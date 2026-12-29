const foodGroups = [
  {
    title: ['Tacos', 'Tacos', 'Տակոներ'],
    note: [
      'We bring our cooking table and make tacos on site. Pick your fillings, from sizzling carne asada to grilled vegetables.',
      'Llevamos nuestra mesa de cocina y preparamos los tacos en tu evento. Elige tus favoritos, desde carne asada recién hecha hasta verduras a la parrilla.',
      'Մեր խոհանոցային սեղանը բերում ենք ձեզ մոտ և տեղում պատրաստում տակոները։ Ընտրեք միջուկները՝ խորոված տավարի մսից մինչև բանջարեղեն։'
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
      ['Tofu fajita tacos', 'Tacos de fajitas de tofu', 'Տոֆուով ֆախիտա տակոներ']
    ]
  },
  {
    title: ['Pupusas', 'Pupusas', 'Պուպուսաներ'],
    note: [
      'Choose your fillings for pupusas hot off the griddle with tangy curtido and salsa roja. Ask about all-night service.',
      'Elige los rellenos para tus pupusas recién salidas del comal, con curtido y salsa roja. Pregunta por el servicio de toda la noche.',
      'Ընտրեք միջուկները։ Պուպուսաները մատուցում ենք տաք՝ թթվաշ կուրտիդոյով ու կարմիր սալսայով։ Հարցրեք նաև ամբողջ գիշեր սպասարկելու մասին։'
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
      'Cool off with hibiscus or tamarind agua fresca. For a late-night celebration, add warm champurrado.',
      'Refresca a tus invitados con agua de jamaica o de tamarindo. Si la fiesta sigue hasta tarde, agrega champurrado calientito.',
      'Հյուրերին առաջարկեք հիբիսկուսով կամ թամարինդով զովացուցիչ ըմպելիք։ Եթե տոնը մինչև ուշ է տևելու, ավելացրեք նաև տաք չամպուրադո։'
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
      'Pair cinnamon-sugar churros with café de olla, or finish the evening with creamy flan and fresh fruit.',
      'Prueba los churros de azúcar y canela con café de olla o cierra la noche con flan cremoso y fruta fresca.',
      'Դարչինով ու շաքարով չուրոների հետ ընտրեք մեքսիկական սուրճ կամ երեկոն ավարտեք նուրբ ֆլանով ու թարմ մրգերով։'
    ],
    items: [
      ['Cinnamon-sugar churros', 'Churros con azúcar y canela', 'Դարչինով ու շաքարով չուրոներ'],
      ['Flan', 'Flan', 'Ֆլան'],
      ['Fresh fruit', 'Fruta fresca', 'Թարմ մրգեր']
    ]
  },
  {
    title: ['Sides & salsas', 'Guarniciones y salsas', 'Խավարտներ և սալսաներ'],
    note: [
      'Round out your taquiza with Mexican rice, beans and esquites. Choose salsas from mild tomato to fiery salsa roja.',
      'Completa tu taquiza con arroz mexicano, frijoles y esquites. Elige tus salsas, desde la de tomate suave hasta la roja bien picante.',
      'Տակոների հետ ընտրեք մեքսիկական բրինձ, լոբի ու էսկիտես։ Ավելացրեք սալսաներ՝ լոլիկի մեղմ սալսայից մինչև կծու կարմիրը։'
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
      ['Medium salsa verde', 'Salsa verde medio picante', 'Միջին կծվության կանաչ սալսա'],
      ['Hot salsa roja', 'Salsa roja picante', 'Կծու կարմիր սալսա'],
      ['Guacamole', 'Guacamole', 'Գուակամոլե'],
      ['Onion', 'Cebolla', 'Սոխ'],
      ['Cilantro', 'Cilantro', 'Համեմ'],
      ['Jalapeños', 'Jalapeños', 'Խալապենյո պղպեղ'],
      ['Esquites (Mexican street corn)', 'Esquites', 'Էսկիտես (մեքսիկական եգիպտացորեն)'],
      ['Elotes on the cob', 'Elotes enteros', 'Ամբողջական եգիպտացորեն'],
      ['French fries', 'Papas fritas', 'Կարտոֆիլ ֆրի'],
      ['Fresh vegetables', 'Verduras frescas', 'Թարմ բանջարեղեն'],
      ['Lettuce salad', 'Ensalada de lechuga', 'Հազարով աղցան'],
      ['Caesar salad', 'Ensalada César', 'Կեսար աղցան'],
      ['Mexican Caesar salad', 'Ensalada César mexicana', 'Մեքսիկական Կեսար աղցան'],
      ['Garden salad', 'Ensalada de la huerta', 'Թարմ բանջարեղենով աղցան'],
      ['Southwest salad', 'Ensalada estilo suroeste', 'Հարավարևմտյան ոճի աղցան']
    ]
  },
  {
    title: ['More entrées', 'Más platillos', 'Այլ ուտեստներ'],
    note: [
      'Add Salvadoran tamales, garlic shrimp skewers or a family favorite. Tell us about special requests when you call or text.',
      'Agrega tamales salvadoreños, brochetas de camarón al ajo o el platillo favorito de tu familia. Si tienes algún pedido especial, llámanos o mándanos un mensaje.',
      'Ավելացրեք սալվադորական տամալներ, սխտորով ծովախեցգետնի շամփուրներ կամ ձեր ընտանիքի սիրելի ուտեստը։ Հատուկ ցանկությունների դեպքում զանգեք կամ գրեք մեզ։'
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
  }
];
