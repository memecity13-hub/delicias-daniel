const foodGroups = [
  {
    title: ['Tacos', 'Tacos', 'Տակոներ'],
    note: [
      'Ask about a taquiza or trays of 20 or 30 tacos. Choose up to two fillings for a tray of 30.',
      'Pide una taquiza o charolas de 20 o 30 tacos. Para la de 30, elige hasta dos rellenos.',
      'Հարցրեք տեղում պատրաստվող տակոների կամ 20 ու 30 հատանոց սկուտեղների մասին։ 30 տակոյի համար ընտրեք մինչև երկու տեսակի միջուկ։'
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
      'Packs of 20 or 30 with curtido and salsa roja. Pick up to three fillings for a pack of 30.',
      'Paquetes de 20 o 30 con curtido y salsa roja. Elige hasta tres rellenos para el de 30.',
      '20 կամ 30 պուպուսա՝ կուրտիդոյով ու կարմիր սալսայով։ 30 հատի համար ընտրեք մինչև երեք տեսակի միջուկ։'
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
      'Aguas frescas by the gallon or in 3-gallon batches. Ask about 2 or 5 gallons of hot drinks.',
      'Aguas frescas de 1 o 3 galones. Pregunta por las bebidas calientes de 2 o 5 galones.',
      'Զովացուցիչ ըմպելիքները՝ 1 կամ 3 գալոնով։ Հարցրեք նաև 2 կամ 5 գալոն տաք ըմպելիք պատվիրելու մասին։'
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
      'Pair a tray of 20 cinnamon-sugar churros with café de olla, or finish with fresh fruit.',
      'Acompaña una charola de 20 churros con café de olla o cierra con fruta fresca.',
      '20 դարչինով ու շաքարով չուրոյի հետ ընտրեք մեքսիկական սուրճ կամ ճաշն ավարտեք թարմ մրգերով։'
    ],
    items: [
      ['Cinnamon-sugar churros', 'Churros con azúcar y canela', 'Դարչինով ու շաքարով չուրոներ'],
      ['Flan', 'Flan', 'Ֆլան'],
      ['Fruit platter', 'Charola de fruta', 'Մրգի սկուտեղ'],
      ['Fruit cups', 'Vasitos de fruta', 'Մրգեր բաժակներով']
    ]
  },
  {
    title: ['Sides & salsas', 'Guarniciones y salsas', 'Խավարտներ և սալսաներ'],
    note: [
      'A half tray of rice, beans or fries serves about 10–12 guests. A full tray serves about 20–25.',
      'Media charola de arroz, frijoles o papas fritas rinde para unas 10 a 12 personas. Una completa, para 20 a 25.',
      'Բրնձի, լոբու կամ ֆրիի կես սկուտեղը մոտ 10–12 հոգու համար է, ամբողջը՝ 20–25։'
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
      ['Esquites (20 or 30 cups)', 'Esquites (20 o 30 vasos)', 'Էսկիտես (20 կամ 30 բաժակ)'],
      ['Elotes on the cob', 'Elotes enteros', 'Ամբողջական եգիպտացորեն'],
      ['French fries', 'Papas fritas', 'Կարտոֆիլ ֆրի'],
      ['Vegetable tray', 'Charola de verduras', 'Բանջարեղենի սկուտեղ'],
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
      'Mix trays and individual portions. Ask about fillings, dressings and condiments for your group.',
      'Combina charolas y porciones individuales. Pregunta por rellenos, aderezos y condimentos para tu evento.',
      'Համադրեք մեծ սկուտեղներն ու առանձին բաժինները։ Հարցրեք միջուկների, սոուսների և համեմունքների մասին։'
    ],
    items: [
      ['Salvadoran tamales (12)', 'Tamales salvadoreños (12)', 'Սալվադորական տամալներ (12)'],
      ['Mexican tamales (12)', 'Tamales mexicanos (12)', 'Մեքսիկական տամալներ (12)'],
      ['Pan con pollo (10 or 20)', 'Panes con pollo (10 o 20)', 'Հավով սենդվիչներ (10 կամ 20)'],
      ['Fish ceviche', 'Ceviche de pescado', 'Ձկան սևիչե'],
      ['Shrimp ceviche', 'Ceviche de camarón', 'Ծովախեցգետնի սևիչե'],
      ['Garlic shrimp skewers', 'Brochetas de camarón al ajo', 'Սխտորով ծովախեցգետնի շամփուրներ'],
      ['Beef skewers', 'Brochetas de res', 'Տավարի մսով շամփուրներ'],
      ['Cheese enchiladas', 'Enchiladas de queso', 'Պանրով էնչիլադաներ'],
      ['Chicken enchiladas', 'Enchiladas de pollo', 'Հավով էնչիլադաներ'],
      ['Cheese quesadillas (20 halves)', 'Quesadillas de queso (20 mitades)', 'Պանրով կեսադիլիաներ (20 կես)'],
      ['Chicken quesadillas (20 halves)', 'Quesadillas de pollo (20 mitades)', 'Հավով կեսադիլիաներ (20 կես)'],
      ['Chiles rellenos', 'Chiles rellenos', 'Լցոնած պղպեղներ'],
      ['Rolled taquitos', 'Taquitos enrollados', 'Փաթաթած տակիտոներ'],
      ['Flautas', 'Flautas', 'Ֆլաուտաներ'],
      ['Crispy tacos dorados', 'Tacos dorados', 'Խրթխրթան տակոներ'],
      ['Hamburgers (20 or 30)', 'Hamburguesas (20 o 30)', 'Համբուրգերներ (20 կամ 30)'],
      ['Cheeseburgers (20 or 30)', 'Hamburguesas con queso (20 o 30)', 'Չիզբուրգերներ (20 կամ 30)'],
      ['Burgers & fries (20 or 30)', 'Hamburguesas con papas (20 o 30)', 'Բուրգերներ ֆրիով (20 կամ 30)'],
      ['Hot dogs', 'Hot dogs', 'Հոթ դոգեր']
    ]
  },
  {
    title: ['Party packages', 'Paquetes para fiestas', 'Խնջույքի փաթեթներ'],
    note: [
      'Each package is for about 20 guests. Ask about adjusting portions for your guest count and service hours.',
      'Cada paquete rinde para unas 20 personas. Pregunta cómo ajustar las porciones al número de invitados y a la duración del servicio.',
      'Յուրաքանչյուր փաթեթ նախատեսված է մոտ 20 հյուրի համար։ Հարցրեք՝ ինչպես հարմարեցնել բաժինները հյուրերի թվին ու սպասարկման տևողությանը։'
    ],
    items: [
      ['Taco Fiesta', 'Taco Fiesta', 'Taco Fiesta'],
      ['Pupusa Party', 'Pupusa Party', 'Pupusa Party'],
      ['Burger Party', 'Burger Party', 'Burger Party'],
      ['Kids Party', 'Kids Party', 'Kids Party']
    ]
  }
];
