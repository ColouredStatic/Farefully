// Farefully v1.16.4 verified price refresh

const IMG={curry:'https://static.wixstatic.com/media/88ce25_5be73dfed6bd4685a03bcf483ab7b29f~mv2.jpg',sausage:'https://static.wixstatic.com/media/88ce25_fa4b9a0759d24e2497559ac0b29915b0~mv2.jpg',cottage:'https://static.wixstatic.com/media/88ce25_6d53a73d38bf437eb5e74147561a2ed7~mv2.jpg',tacos:'https://static.wixstatic.com/media/88ce25_a594e88f3d8a41a2b5bd3cf877d3b35c~mv2.jpg'};
const P={"beef":{"n":"Beef mince","pack":500,"u":"g","p":3.39,"c":"Meat"},"pork":{"n":"Pork mince","pack":500,"u":"g","p":2.15,"c":"Meat"},"chicken":{"n":"Chicken breast","pack":1000,"u":"g","p":7.25,"c":"Meat"},"sausages":{"n":"Sausages","pack":16,"u":"each","p":1.99,"c":"Meat"},"whole":{"n":"Whole chicken","pack":1850,"u":"g","p":4.69,"c":"Meat"},"gammon":{"n":"Gammon joint","pack":1200,"u":"g","p":6.25,"c":"Meat"},"bacon":{"n":"Bacon","pack":300,"u":"g","p":2.15,"c":"Meat"},"whitefish":{"n":"White fish fillets","pack":500,"u":"g","p":2.15,"c":"Frozen"},"salmon":{"n":"Salmon fillets","pack":480,"u":"g","p":6.85,"c":"Fish"},"eggs":{"n":"Eggs","pack":15,"u":"each","p":2.85,"c":"Dairy"},"cheese":{"n":"Cheddar","pack":500,"u":"g","p":3.1,"c":"Dairy"},"creamcheese":{"n":"Cream cheese","pack":300,"u":"g","p":1.95,"c":"Dairy"},"milk":{"n":"Milk","pack":2272,"u":"ml","p":1.75,"c":"Dairy"},"bread":{"n":"Bread","pack":20,"u":"slice","p":0.75,"c":"Bakery"},"wraps":{"n":"Wraps","pack":8,"u":"each","p":1.25,"c":"Bakery"},"buns":{"n":"Burger buns","pack":6,"u":"each","p":1.3,"c":"Bakery"},"naan":{"n":"Naan","pack":4,"u":"each","p":1.4,"c":"Bakery"},"pastry":{"n":"Ready rolled pastry","pack":375,"u":"g","p":1.2,"c":"Chilled"},"pasta":{"n":"Pasta","pack":500,"u":"g","p":0.6,"c":"Cupboard"},"spaghetti":{"n":"Spaghetti","pack":500,"u":"g","p":0.28,"c":"Cupboard"},"rice":{"n":"Rice","pack":1000,"u":"g","p":0.52,"c":"Cupboard"},"noodles":{"n":"Noodles","pack":500,"u":"g","p":1.9,"c":"Cupboard"},"couscous":{"n":"Couscous","pack":500,"u":"g","p":1.3,"c":"Cupboard"},"potatoes":{"n":"Potatoes","pack":2500,"u":"g","p":1.69,"c":"Produce"},"onions":{"n":"Onions","pack":1000,"u":"g","p":0.95,"c":"Produce"},"carrots":{"n":"Carrots","pack":1000,"u":"g","p":0.75,"c":"Produce"},"peppers":{"n":"Peppers","pack":3,"u":"each","p":1.75,"c":"Produce"},"broccoli":{"n":"Broccoli","pack":1,"u":"each","p":0.9,"c":"Produce"},"mushrooms":{"n":"Mushrooms","pack":400,"u":"g","p":1.6,"c":"Produce"},"courgettes":{"n":"Courgettes","pack":3,"u":"each","p":2.5,"c":"Produce"},"spinach":{"n":"Spinach","pack":240,"u":"g","p":1.09,"c":"Produce"},"lettuce":{"n":"Lettuce","pack":1,"u":"each","p":0.9,"c":"Produce"},"peas":{"n":"Frozen peas","pack":1000,"u":"g","p":1.25,"c":"Frozen"},"mixed":{"n":"Frozen mixed veg","pack":1000,"u":"g","p":0.99,"c":"Frozen"},"sweetcorn":{"n":"Sweetcorn","pack":500,"u":"g","p":0.75,"c":"Frozen"},"passata":{"n":"Passata","pack":500,"u":"g","p":0.6,"c":"Cupboard"},"choppedtom":{"n":"Chopped tomatoes","pack":400,"u":"g","p":0.43,"c":"Cupboard"},"beans":{"n":"Baked beans","pack":420,"u":"g","p":0.4,"c":"Cupboard"},"kidney":{"n":"Kidney beans","pack":400,"u":"g","p":0.39,"c":"Cupboard"},"chickpeas":{"n":"Chickpeas","pack":400,"u":"g","p":0.41,"c":"Cupboard"},"lentils":{"n":"Red lentils","pack":500,"u":"g","p":0.89,"c":"Cupboard"},"curry":{"n":"Curry sauce","pack":500,"u":"g","p":1.15,"c":"Cupboard"},"gravy":{"n":"Gravy","pack":300,"u":"g","p":1.1,"c":"Cupboard"},"stock":{"n":"Stock cubes","pack":12,"u":"each","p":1.35,"c":"Cupboard"},"pesto":{"n":"Pesto","pack":190,"u":"g","p":1.35,"c":"Cupboard"},"soy":{"n":"Soy sauce","pack":150,"u":"ml","p":0.95,"c":"Cupboard"},"bbq":{"n":"BBQ sauce","pack":500,"u":"ml","p":1.25,"c":"Cupboard"},"flour":{"n":"Plain flour","pack":1000,"u":"g","p":0.5,"c":"Cupboard"},"breadcrumbs":{"n":"Breadcrumbs","pack":300,"u":"g","p":2.2,"c":"Cupboard"},"cereal":{"n":"Cereal","pack":500,"u":"g","p":0.99,"c":"Breakfast"},"oats":{"n":"Oats","pack":1000,"u":"g","p":0.85,"c":"Breakfast"},"bananas":{"n":"Bananas","pack":7,"u":"each","p":1.1,"c":"Produce"},"apples":{"n":"Apples","pack":6,"u":"each","p":1.59,"c":"Produce"},"ham":{"n":"Ham","pack":200,"u":"g","p":1.9,"c":"Chilled"},"tuna":{"n":"Tuna","pack":145,"u":"g","p":0.75,"c":"Cupboard"},"mayo":{"n":"Mayonnaise","pack":500,"u":"ml","p":0.95,"c":"Cupboard"},"fishfingers":{"n":"Fish fingers","pack":10,"u":"each","p":0.8,"c":"Frozen"},"salsa":{"n":"Salsa","pack":300,"u":"g","p":0.99,"c":"Cupboard"},"popcorn":{"n":"Popcorn","pack":500,"u":"g","p":1.5,"c":"Snacks"},"biscuits":{"n":"Biscuits","pack":300,"u":"g","p":0.75,"c":"Snacks"},"yoghurts":{"n":"Yoghurts","pack":6,"u":"each","p":0.99,"c":"Snacks"},"turkeymince":{"n":"Turkey mince","pack":500,"u":"g","p":3.99,"c":"Meat"},"turkeybreast":{"n":"Turkey breast steaks","pack":500,"u":"g","p":4.95,"c":"Meat"},"chickenthigh":{"n":"Chicken thigh fillets","pack":600,"u":"g","p":4.39,"c":"Meat"},"chickendrum":{"n":"Chicken drumsticks","pack":1000,"u":"g","p":2.15,"c":"Meat"},"chickenmince":{"n":"Chicken mince","pack":500,"u":"g","p":2.49,"c":"Meat"},"beefsteak":{"n":"Beef frying steak","pack":400,"u":"g","p":6,"c":"Meat"},"dicedbeef":{"n":"Diced beef","pack":500,"u":"g","p":5.65,"c":"Meat"},"leanbeef":{"n":"Lean beef mince","pack":500,"u":"g","p":5.19,"c":"Meat"},"porkchops":{"n":"Pork chops","pack":600,"u":"g","p":3.25,"c":"Meat"},"porkloin":{"n":"Pork loin steaks","pack":600,"u":"g","p":3.75,"c":"Meat"},"dicedpork":{"n":"Diced pork","pack":500,"u":"g","p":4,"c":"Meat"},"lambmince":{"n":"Lamb mince","pack":500,"u":"g","p":5.75,"c":"Meat"},"lambleg":{"n":"Lamb leg steaks","pack":500,"u":"g","p":8.85,"c":"Meat"},"smokedbacon":{"n":"Smoked bacon","pack":300,"u":"g","p":2.25,"c":"Meat"},"chorizo":{"n":"Chorizo","pack":225,"u":"g","p":3.3,"c":"Meat"},"cod":{"n":"Cod fillets","pack":500,"u":"g","p":5.5,"c":"Fish"},"haddock":{"n":"Haddock fillets","pack":500,"u":"g","p":5.5,"c":"Fish"},"pollock":{"n":"Pollock fillets","pack":500,"u":"g","p":4.1,"c":"Fish"},"smokedsalmon":{"n":"Smoked salmon","pack":200,"u":"g","p":4.5,"c":"Fish"},"mackerel":{"n":"Mackerel fillets","pack":300,"u":"g","p":4.95,"c":"Fish"},"sardines":{"n":"Tinned sardines","pack":120,"u":"g","p":0.75,"c":"Fish"},"prawns":{"n":"Cooked prawns","pack":300,"u":"g","p":4.5,"c":"Fish"},"fishcakes":{"n":"Fish cakes","pack":4,"u":"each","p":3.6,"c":"Fish"},"tofu":{"n":"Firm tofu","pack":300,"u":"g","p":1.45,"c":"Plant protein"},"tempeh":{"n":"Tempeh","pack":200,"u":"g","p":2.85,"c":"Plant protein"},"plantmince":{"n":"Plant-based mince","pack":500,"u":"g","p":1.65,"c":"Plant protein"},"vegansausages":{"n":"Vegan sausages","pack":6,"u":"each","p":1.29,"c":"Plant protein"},"veggieburgers":{"n":"Vegetable burgers","pack":4,"u":"each","p":3.5,"c":"Plant protein"},"meatfreepieces":{"n":"Meat-free chicken-style pieces","pack":500,"u":"g","p":3.75,"c":"Plant protein"},"falafel":{"n":"Falafel","pack":300,"u":"g","p":3.9,"c":"Plant protein"},"edamame":{"n":"Edamame beans","pack":500,"u":"g","p":3,"c":"Plant protein"},"blackbeans":{"n":"Black beans","pack":400,"u":"g","p":0.45,"c":"Plant protein"},"cannellini":{"n":"Cannellini beans","pack":400,"u":"g","p":0.45,"c":"Plant protein"},"butterbeans":{"n":"Butter beans","pack":400,"u":"g","p":0.45,"c":"Plant protein"},"mixedbeans":{"n":"Mixed beans","pack":400,"u":"g","p":0.75,"c":"Plant protein"},"greenlentils":{"n":"Green lentils","pack":400,"u":"g","p":1.4,"c":"Plant protein"},"puylentils":{"n":"Puy lentils","pack":250,"u":"g","p":2.15,"c":"Plant protein"},"mozzarella":{"n":"Mozzarella","pack":250,"u":"g","p":1.89,"c":"Dairy"},"parmesan":{"n":"Parmesan","pack":200,"u":"g","p":4,"c":"Dairy"},"feta":{"n":"Feta","pack":200,"u":"g","p":1.89,"c":"Dairy"},"halloumi":{"n":"Halloumi","pack":225,"u":"g","p":1.99,"c":"Dairy"},"greekyoghurt":{"n":"Greek yoghurt","pack":500,"u":"g","p":0.95,"c":"Dairy"},"plainyoghurt":{"n":"Natural yoghurt","pack":500,"u":"g","p":0.55,"c":"Dairy"},"cremefraiche":{"n":"Crème fraîche","pack":300,"u":"g","p":1.45,"c":"Dairy"},"doublecream":{"n":"Double cream","pack":300,"u":"ml","p":1.29,"c":"Dairy"},"sourcream":{"n":"Sour cream","pack":300,"u":"g","p":1.75,"c":"Dairy"},"butter":{"n":"Butter","pack":250,"u":"g","p":1.85,"c":"Dairy"},"oatmilk":{"n":"Oat drink","pack":1000,"u":"ml","p":1.09,"c":"Dairy alternatives"},"soymilk":{"n":"Soya drink","pack":1000,"u":"ml","p":0.85,"c":"Dairy alternatives"},"almondmilk":{"n":"Almond drink","pack":1000,"u":"ml","p":0.99,"c":"Dairy alternatives"},"coconutdrink":{"n":"Coconut drink","pack":1000,"u":"ml","p":2.3,"c":"Dairy alternatives"},"dairyfreecheese":{"n":"Dairy-free grated cheese","pack":200,"u":"g","p":1.95,"c":"Dairy alternatives"},"dairyfreeblock":{"n":"Dairy-free cheese block","pack":200,"u":"g","p":2.75,"c":"Dairy alternatives"},"plantcreamcheese":{"n":"Plant-based soft cheese","pack":200,"u":"g","p":2.3,"c":"Dairy alternatives"},"plantcream":{"n":"Plant-based cream","pack":250,"u":"ml","p":1.75,"c":"Dairy alternatives"},"dairyfreeyoghurt":{"n":"Dairy-free yoghurt","pack":400,"u":"g","p":2.5,"c":"Dairy alternatives"},"plantspread":{"n":"Plant-based spread","pack":500,"u":"g","p":2,"c":"Dairy alternatives"},"veganpesto":{"n":"Vegan pesto","pack":190,"u":"g","p":2.2,"c":"Dairy alternatives"},"basmati":{"n":"Basmati rice","pack":1000,"u":"g","p":1.79,"c":"Cupboard"},"longgrain":{"n":"Long grain rice","pack":1000,"u":"g","p":0.52,"c":"Cupboard"},"brownrice":{"n":"Brown rice","pack":1000,"u":"g","p":1.39,"c":"Cupboard"},"arborio":{"n":"Risotto rice","pack":500,"u":"g","p":2.45,"c":"Cupboard"},"quinoa":{"n":"Quinoa","pack":500,"u":"g","p":2.9,"c":"Cupboard"},"bulgur":{"n":"Bulgur wheat","pack":500,"u":"g","p":2.1,"c":"Cupboard"},"orzo":{"n":"Orzo pasta","pack":500,"u":"g","p":0.69,"c":"Cupboard"},"penne":{"n":"Penne pasta","pack":500,"u":"g","p":0.69,"c":"Cupboard"},"fusilli":{"n":"Fusilli pasta","pack":500,"u":"g","p":0.6,"c":"Cupboard"},"macaroni":{"n":"Macaroni","pack":500,"u":"g","p":0.69,"c":"Cupboard"},"lasagne":{"n":"Lasagne sheets","pack":500,"u":"g","p":0.75,"c":"Cupboard"},"gnocchi":{"n":"Potato gnocchi","pack":500,"u":"g","p":1.5,"c":"Cupboard"},"eggnoodles":{"n":"Egg noodles","pack":300,"u":"g","p":1.15,"c":"Cupboard"},"ricenoodles":{"n":"Rice noodles","pack":300,"u":"g","p":2.6,"c":"Cupboard"},"udon":{"n":"Udon noodles","pack":300,"u":"g","p":1.8,"c":"Cupboard"},"ramen":{"n":"Ramen noodles","pack":300,"u":"g","p":1.75,"c":"Cupboard"},"polenta":{"n":"Polenta","pack":500,"u":"g","p":2.5,"c":"Cupboard"},"pitta":{"n":"Pitta breads","pack":6,"u":"each","p":0.85,"c":"Bakery"},"bagels":{"n":"Bagels","pack":5,"u":"each","p":0.99,"c":"Bakery"},"rolls":{"n":"Bread rolls","pack":6,"u":"each","p":1.2,"c":"Bakery"},"ciabatta":{"n":"Ciabatta rolls","pack":4,"u":"each","p":1.4,"c":"Bakery"},"sourdough":{"n":"Sourdough loaf","pack":1,"u":"each","p":2.25,"c":"Bakery"},"flatbreads":{"n":"Flatbreads","pack":6,"u":"each","p":2.25,"c":"Bakery"},"tortillas":{"n":"Corn tortillas","pack":8,"u":"each","p":1.8,"c":"Bakery"},"gfpasta":{"n":"Gluten-free pasta","pack":500,"u":"g","p":0.75,"c":"Free From"},"gfspaghetti":{"n":"Gluten-free spaghetti","pack":500,"u":"g","p":0.75,"c":"Free From"},"gfnoodles":{"n":"Gluten-free noodles","pack":250,"u":"g","p":3.05,"c":"Free From"},"gfbread":{"n":"Gluten-free bread","pack":14,"u":"slice","p":2.25,"c":"Free From"},"gfwraps":{"n":"Gluten-free wraps","pack":6,"u":"each","p":3,"c":"Free From"},"gfbuns":{"n":"Gluten-free burger buns","pack":4,"u":"each","p":3.5,"c":"Free From"},"gfnaan":{"n":"Gluten-free naan","pack":2,"u":"each","p":2.5,"c":"Free From"},"gfflour":{"n":"Gluten-free plain flour","pack":1000,"u":"g","p":1.85,"c":"Free From"},"gfcrumbs":{"n":"Gluten-free breadcrumbs","pack":200,"u":"g","p":1.8,"c":"Free From"},"gfcereal":{"n":"Gluten-free cereal","pack":375,"u":"g","p":2.1,"c":"Free From"},"gfoats":{"n":"Gluten-free oats","pack":500,"u":"g","p":1.95,"c":"Free From"},"gfcouscous":{"n":"Gluten-free couscous alternative","pack":300,"u":"g","p":2,"c":"Free From"},"gfcrackers":{"n":"Gluten-free crackers","pack":200,"u":"g","p":3.15,"c":"Free From"},"gfbiscuits":{"n":"Gluten-free biscuits","pack":200,"u":"g","p":2.3,"c":"Free From"},"tomatoes":{"n":"Tomatoes","pack":6,"u":"each","p":0.99,"c":"Produce"},"cherrytomatoes":{"n":"Cherry tomatoes","pack":300,"u":"g","p":0.85,"c":"Produce"},"cucumber":{"n":"Cucumber","pack":1,"u":"each","p":1,"c":"Produce"},"aubergine":{"n":"Aubergine","pack":1,"u":"each","p":1.05,"c":"Produce"},"sweetpotatoes":{"n":"Sweet potatoes","pack":1000,"u":"g","p":1.35,"c":"Produce"},"cabbage":{"n":"Cabbage","pack":1,"u":"each","p":0.8,"c":"Produce"},"cauliflower":{"n":"Cauliflower","pack":1,"u":"each","p":1.18,"c":"Produce"},"greenbeans":{"n":"Green beans","pack":220,"u":"g","p":0.85,"c":"Produce"},"kale":{"n":"Kale","pack":200,"u":"g","p":1,"c":"Produce"},"leeks":{"n":"Leeks","pack":500,"u":"g","p":1.37,"c":"Produce"},"celery":{"n":"Celery","pack":1,"u":"each","p":0.65,"c":"Produce"},"springonions":{"n":"Spring onions","pack":100,"u":"g","p":0.75,"c":"Produce"},"garlic":{"n":"Garlic","pack":3,"u":"each","p":0.7,"c":"Produce"},"ginger":{"n":"Fresh ginger","pack":100,"u":"g","p":0.8,"c":"Produce"},"chillies":{"n":"Fresh chillies","pack":100,"u":"g","p":1.45,"c":"Produce"},"avocado":{"n":"Avocados","pack":2,"u":"each","p":1.39,"c":"Produce"},"saladleaves":{"n":"Salad leaves","pack":200,"u":"g","p":1.1,"c":"Produce"},"butternut":{"n":"Butternut squash","pack":1,"u":"each","p":1.3,"c":"Produce"},"parsnips":{"n":"Parsnips","pack":500,"u":"g","p":0.85,"c":"Produce"},"beetroot":{"n":"Cooked beetroot","pack":500,"u":"g","p":1,"c":"Produce"},"freshcorn":{"n":"Corn on the cob","pack":4,"u":"each","p":2.6,"c":"Produce"},"oranges":{"n":"Oranges","pack":6,"u":"each","p":1.7,"c":"Produce"},"pears":{"n":"Pears","pack":6,"u":"each","p":3.6,"c":"Produce"},"grapes":{"n":"Grapes","pack":500,"u":"g","p":1.99,"c":"Produce"},"strawberries":{"n":"Strawberries","pack":400,"u":"g","p":4.6,"c":"Produce"},"blueberries":{"n":"Blueberries","pack":300,"u":"g","p":3.4,"c":"Produce"},"raspberries":{"n":"Raspberries","pack":250,"u":"g","p":3.25,"c":"Produce"},"lemons":{"n":"Lemons","pack":4,"u":"each","p":0.89,"c":"Produce"},"limes":{"n":"Limes","pack":4,"u":"each","p":0.95,"c":"Produce"},"mango":{"n":"Mango","pack":2,"u":"each","p":1.75,"c":"Produce"},"pineapple":{"n":"Pineapple","pack":1,"u":"each","p":1,"c":"Produce"},"melon":{"n":"Melon","pack":1,"u":"each","p":1.79,"c":"Produce"},"tomatopuree":{"n":"Tomato purée","pack":200,"u":"g","p":2.5,"c":"Cupboard"},"coconutmilk":{"n":"Coconut milk","pack":400,"u":"ml","p":0.75,"c":"Cupboard"},"sweetcorn_tin":{"n":"Tinned sweetcorn","pack":340,"u":"g","p":0.7,"c":"Cupboard"},"ketchup":{"n":"Tomato ketchup","pack":500,"u":"ml","p":2.5,"c":"Cupboard"},"mustard":{"n":"Mustard","pack":185,"u":"g","p":0.85,"c":"Cupboard"},"worcester":{"n":"Worcestershire sauce","pack":150,"u":"ml","p":1.3,"c":"Cupboard"},"hoisin":{"n":"Hoisin sauce","pack":250,"u":"ml","p":2.55,"c":"Cupboard"},"teriyaki":{"n":"Teriyaki sauce","pack":250,"u":"ml","p":2.25,"c":"Cupboard"},"sweetchilli":{"n":"Sweet chilli sauce","pack":500,"u":"ml","p":2.75,"c":"Cupboard"},"hotsauce":{"n":"Hot sauce","pack":150,"u":"ml","p":1.2,"c":"Cupboard"},"redpesto":{"n":"Red pesto","pack":190,"u":"g","p":1.35,"c":"Cupboard"},"greenpesto":{"n":"Green pesto","pack":190,"u":"g","p":1.35,"c":"Cupboard"},"currypaste":{"n":"Curry paste","pack":200,"u":"g","p":2.1,"c":"Cupboard"},"tikkasauce":{"n":"Tikka cooking sauce","pack":500,"u":"g","p":1.5,"c":"Cupboard"},"kormasauce":{"n":"Korma cooking sauce","pack":500,"u":"g","p":1.5,"c":"Cupboard"},"vinegar":{"n":"Malt vinegar","pack":568,"u":"ml","p":0.75,"c":"Cupboard"},"balsamic":{"n":"Balsamic vinegar","pack":250,"u":"ml","p":1.2,"c":"Cupboard"},"oliveoil":{"n":"Olive oil","pack":500,"u":"ml","p":4.5,"c":"Cupboard"},"vegoil":{"n":"Vegetable oil","pack":1000,"u":"ml","p":1.45,"c":"Cupboard"},"sesameoil":{"n":"Sesame oil","pack":150,"u":"ml","p":1.65,"c":"Cupboard"},"tamari":{"n":"Gluten-free tamari","pack":150,"u":"ml","p":2.35,"c":"Cupboard"},"veganmayo":{"n":"Vegan mayonnaise","pack":500,"u":"ml","p":3.2,"c":"Cupboard"},"paprika":{"n":"Paprika","pack":50,"u":"g","p":1.35,"c":"Cupboard"},"smokedpaprika":{"n":"Smoked paprika","pack":50,"u":"g","p":1.35,"c":"Cupboard"},"cumin":{"n":"Ground cumin","pack":50,"u":"g","p":1.35,"c":"Cupboard"},"coriander":{"n":"Ground coriander","pack":50,"u":"g","p":1.6,"c":"Cupboard"},"oregano":{"n":"Dried oregano","pack":20,"u":"g","p":1.95,"c":"Cupboard"},"basil":{"n":"Dried basil","pack":20,"u":"g","p":1,"c":"Cupboard"},"thyme":{"n":"Dried thyme","pack":20,"u":"g","p":0.85,"c":"Cupboard"},"rosemary":{"n":"Dried rosemary","pack":20,"u":"g","p":0.85,"c":"Cupboard"},"mixedherbs":{"n":"Mixed herbs","pack":20,"u":"g","p":1.1,"c":"Cupboard"},"garammasala":{"n":"Garam masala","pack":50,"u":"g","p":1.55,"c":"Cupboard"},"currypowder":{"n":"Curry powder","pack":80,"u":"g","p":1,"c":"Cupboard"},"turmeric":{"n":"Turmeric","pack":50,"u":"g","p":0.95,"c":"Cupboard"},"cinnamon":{"n":"Ground cinnamon","pack":50,"u":"g","p":1.55,"c":"Cupboard"},"chillipowder":{"n":"Chilli powder","pack":50,"u":"g","p":1,"c":"Cupboard"},"garlicgranules":{"n":"Garlic granules","pack":50,"u":"g","p":1,"c":"Cupboard"},"blackpepper":{"n":"Black pepper","pack":50,"u":"g","p":1.2,"c":"Cupboard"},"salt":{"n":"Salt","pack":750,"u":"g","p":0.75,"c":"Cupboard"},"granola":{"n":"Granola","pack":500,"u":"g","p":2,"c":"Breakfast"},"cornflakes":{"n":"Corn flakes","pack":500,"u":"g","p":0.99,"c":"Breakfast"},"wheatbiscuits":{"n":"Wheat biscuits","pack":24,"u":"each","p":1.45,"c":"Breakfast"},"peanutbutter":{"n":"Peanut butter","pack":340,"u":"g","p":1.75,"c":"Breakfast"},"jam":{"n":"Jam","pack":454,"u":"g","p":1.1,"c":"Breakfast"},"honey":{"n":"Honey","pack":340,"u":"g","p":1.5,"c":"Breakfast"},"crackers":{"n":"Crackers","pack":300,"u":"g","p":1.5,"c":"Snacks"},"ricecakes":{"n":"Rice cakes","pack":130,"u":"g","p":0.95,"c":"Snacks"},"hummus":{"n":"Hummus","pack":200,"u":"g","p":1.15,"c":"Snacks"},"raisins":{"n":"Raisins","pack":500,"u":"g","p":1.69,"c":"Snacks"},"almonds":{"n":"Almonds","pack":200,"u":"g","p":1.69,"c":"Snacks"},"mixednuts":{"n":"Mixed nuts","pack":200,"u":"g","p":2.25,"c":"Snacks"},"pretzels":{"n":"Pretzels","pack":200,"u":"g","p":1.75,"c":"Snacks"},"oatbars":{"n":"Oat bars","pack":6,"u":"each","p":1.8,"c":"Snacks"},"cornflour":{"n":"Cornflour","pack":500,"u":"g","p":1.7,"c":"Cupboard"},"bicarb":{"n":"Bicarbonate of soda","pack":200,"u":"g","p":0.8,"c":"Cupboard"},"bakingpowder":{"n":"Baking powder","pack":170,"u":"g","p":1,"c":"Cupboard"},"sugar":{"n":"Granulated sugar","pack":1000,"u":"g","p":1.09,"c":"Cupboard"},"brownsugar":{"n":"Brown sugar","pack":500,"u":"g","p":2,"c":"Cupboard"},"cocoa":{"n":"Cocoa powder","pack":250,"u":"g","p":3,"c":"Cupboard"},"eggreplacer":{"n":"Egg replacer","pack":200,"u":"g","p":3,"c":"Cupboard"},"nutritionalyeast":{"n":"Nutritional yeast","pack":100,"u":"g","p":3.5,"c":"Cupboard"}};
const CANONICAL={"beef":{"n":"Beef mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Beef mince","popular":true,"pork":false},"pork":{"n":"Pork mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Pork mince","popular":false,"pork":true},"chicken":{"n":"Chicken breast","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"chicken breast fillets 1kg","popular":true,"pork":false},"sausages":{"n":"Sausages","c":"Meat","u":"each","animal":"meat","allergens":[],"refresh":"daily","search":"Sausages","popular":true,"pork":true},"whole":{"n":"Whole chicken","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Whole chicken","popular":false,"pork":false},"gammon":{"n":"Gammon joint","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Gammon joint","popular":false,"pork":true},"bacon":{"n":"Bacon","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Bacon","popular":false,"pork":true},"whitefish":{"n":"White fish fillets","c":"Frozen","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"White fish fillets","popular":false,"pork":false},"salmon":{"n":"Salmon fillets","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Salmon fillets","popular":false,"pork":false},"eggs":{"n":"Eggs","c":"Dairy","u":"each","animal":"egg","allergens":["egg"],"refresh":"daily","search":"own brand free range eggs 12 pack","popular":true,"pork":false},"cheese":{"n":"Cheddar","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"mature cheddar cheese block 400g","popular":true,"pork":false},"creamcheese":{"n":"Cream cheese","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Cream cheese","popular":false,"pork":false},"milk":{"n":"Milk","c":"Dairy","u":"ml","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"semi skimmed milk 4 pints","popular":true,"pork":false},"bread":{"n":"Bread","c":"Bakery","u":"slice","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"white medium sliced bread loaf","popular":true,"pork":false},"wraps":{"n":"Wraps","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Wraps","popular":true,"pork":false},"buns":{"n":"Burger buns","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Burger buns","popular":false,"pork":false},"naan":{"n":"Naan","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Naan","popular":false,"pork":false},"pastry":{"n":"Ready rolled pastry","c":"Chilled","u":"g","animal":"plant","allergens":["gluten"],"refresh":"daily","search":"Ready rolled pastry","popular":false,"pork":false},"pasta":{"n":"Pasta","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"dried penne pasta 500g","popular":true,"pork":false},"spaghetti":{"n":"Spaghetti","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"dried spaghetti 500g","popular":true,"pork":false},"rice":{"n":"Rice","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"long grain rice 1kg","popular":true,"pork":false},"noodles":{"n":"Noodles","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Noodles","popular":false,"pork":false},"couscous":{"n":"Couscous","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Couscous","popular":false,"pork":false},"potatoes":{"n":"Potatoes","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"white potatoes 2kg","popular":true,"pork":false},"onions":{"n":"Onions","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Onions","popular":true,"pork":false},"carrots":{"n":"Carrots","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Carrots","popular":true,"pork":false},"peppers":{"n":"Peppers","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Peppers","popular":true,"pork":false},"broccoli":{"n":"Broccoli","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Broccoli","popular":true,"pork":false},"mushrooms":{"n":"Mushrooms","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Mushrooms","popular":false,"pork":false},"courgettes":{"n":"Courgettes","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Courgettes","popular":false,"pork":false},"spinach":{"n":"Spinach","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Spinach","popular":false,"pork":false},"lettuce":{"n":"Lettuce","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Lettuce","popular":false,"pork":false},"peas":{"n":"Frozen peas","c":"Frozen","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Frozen peas","popular":true,"pork":false},"mixed":{"n":"Frozen mixed veg","c":"Frozen","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Frozen mixed veg","popular":false,"pork":false},"sweetcorn":{"n":"Sweetcorn","c":"Frozen","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Sweetcorn","popular":false,"pork":false},"passata":{"n":"Passata","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Passata","popular":true,"pork":false},"choppedtom":{"n":"Chopped tomatoes","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Chopped tomatoes","popular":false,"pork":false},"beans":{"n":"Baked beans","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Baked beans","popular":true,"pork":false},"kidney":{"n":"Kidney beans","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Kidney beans","popular":false,"pork":false},"chickpeas":{"n":"Chickpeas","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Chickpeas","popular":false,"pork":false},"lentils":{"n":"Red lentils","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Red lentils","popular":false,"pork":false},"curry":{"n":"Curry sauce","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Curry sauce","popular":false,"pork":false},"gravy":{"n":"Gravy","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Gravy","popular":false,"pork":false},"stock":{"n":"Stock cubes","c":"Cupboard","u":"each","animal":"plant","allergens":[],"refresh":"weekly","search":"Stock cubes","popular":false,"pork":false},"pesto":{"n":"Pesto","c":"Cupboard","u":"g","animal":"plant","allergens":["milk","tree_nuts"],"refresh":"weekly","search":"Pesto","popular":false,"pork":false},"soy":{"n":"Soy sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":["gluten","soy"],"refresh":"weekly","search":"Soy sauce","popular":false,"pork":false},"bbq":{"n":"BBQ sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"BBQ sauce","popular":false,"pork":false},"flour":{"n":"Plain flour","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Plain flour","popular":false,"pork":false},"breadcrumbs":{"n":"Breadcrumbs","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Breadcrumbs","popular":false,"pork":false},"cereal":{"n":"Cereal","c":"Breakfast","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Cereal","popular":false,"pork":false},"oats":{"n":"Oats","c":"Breakfast","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Oats","popular":true,"pork":false},"bananas":{"n":"Bananas","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Bananas","popular":true,"pork":false},"apples":{"n":"Apples","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Apples","popular":true,"pork":false},"ham":{"n":"Ham","c":"Chilled","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Ham","popular":false,"pork":true},"tuna":{"n":"Tuna","c":"Cupboard","u":"g","animal":"fish","allergens":["fish"],"refresh":"weekly","search":"Tuna","popular":true,"pork":false},"mayo":{"n":"Mayonnaise","c":"Cupboard","u":"ml","animal":"plant","allergens":["egg"],"refresh":"weekly","search":"Mayonnaise","popular":false,"pork":false},"fishfingers":{"n":"Fish fingers","c":"Frozen","u":"each","animal":"fish","allergens":["fish","gluten"],"refresh":"daily","search":"Fish fingers","popular":false,"pork":false},"salsa":{"n":"Salsa","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Salsa","popular":false,"pork":false},"popcorn":{"n":"Popcorn","c":"Snacks","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Popcorn","popular":false,"pork":false},"biscuits":{"n":"Biscuits","c":"Snacks","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Biscuits","popular":false,"pork":false},"yoghurts":{"n":"Yoghurts","c":"Snacks","u":"each","animal":"dairy","allergens":["milk"],"refresh":"weekly","search":"Yoghurts","popular":false,"pork":false},"turkeymince":{"n":"Turkey mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Turkey mince","popular":false,"pork":false},"turkeybreast":{"n":"Turkey breast steaks","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Turkey breast steaks","popular":false,"pork":false},"chickenthigh":{"n":"Chicken thigh fillets","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Chicken thigh fillets","popular":false,"pork":false},"chickendrum":{"n":"Chicken drumsticks","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Chicken drumsticks","popular":false,"pork":false},"chickenmince":{"n":"Chicken mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Chicken mince","popular":false,"pork":false},"beefsteak":{"n":"Beef frying steak","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Beef frying steak","popular":false,"pork":false},"dicedbeef":{"n":"Diced beef","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Diced beef","popular":false,"pork":false},"leanbeef":{"n":"Lean beef mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Lean beef mince","popular":false,"pork":false},"porkchops":{"n":"Pork chops","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Pork chops","popular":false,"pork":true},"porkloin":{"n":"Pork loin steaks","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Pork loin steaks","popular":false,"pork":true},"dicedpork":{"n":"Diced pork","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Diced pork","popular":false,"pork":true},"lambmince":{"n":"Lamb mince","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Lamb mince","popular":false,"pork":false},"lambleg":{"n":"Lamb leg steaks","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Lamb leg steaks","popular":false,"pork":false},"smokedbacon":{"n":"Smoked bacon","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Smoked bacon","popular":false,"pork":true},"chorizo":{"n":"Chorizo","c":"Meat","u":"g","animal":"meat","allergens":[],"refresh":"daily","search":"Chorizo","popular":false,"pork":true},"cod":{"n":"Cod fillets","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Cod fillets","popular":false,"pork":false},"haddock":{"n":"Haddock fillets","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Haddock fillets","popular":false,"pork":false},"pollock":{"n":"Pollock fillets","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Pollock fillets","popular":false,"pork":false},"smokedsalmon":{"n":"Smoked salmon","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Smoked salmon","popular":false,"pork":false},"mackerel":{"n":"Mackerel fillets","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Mackerel fillets","popular":false,"pork":false},"sardines":{"n":"Tinned sardines","c":"Fish","u":"g","animal":"fish","allergens":["fish"],"refresh":"daily","search":"Tinned sardines","popular":false,"pork":false},"prawns":{"n":"Cooked prawns","c":"Fish","u":"g","animal":"fish","allergens":["crustaceans"],"refresh":"daily","search":"Cooked prawns","popular":false,"pork":false},"fishcakes":{"n":"Fish cakes","c":"Fish","u":"each","animal":"fish","allergens":["fish","gluten"],"refresh":"daily","search":"Fish cakes","popular":false,"pork":false},"tofu":{"n":"Firm tofu","c":"Plant protein","u":"g","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Firm tofu","popular":true,"pork":false},"tempeh":{"n":"Tempeh","c":"Plant protein","u":"g","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Tempeh","popular":false,"pork":false},"plantmince":{"n":"Plant-based mince","c":"Plant protein","u":"g","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Plant-based mince","popular":false,"pork":false},"vegansausages":{"n":"Vegan sausages","c":"Plant protein","u":"each","animal":"plant","allergens":["soy","gluten"],"refresh":"3d","search":"Vegan sausages","popular":false,"pork":false},"veggieburgers":{"n":"Vegetable burgers","c":"Plant protein","u":"each","animal":"plant","allergens":[],"refresh":"3d","search":"Vegetable burgers","popular":false,"pork":false},"meatfreepieces":{"n":"Meat-free chicken-style pieces","c":"Plant protein","u":"g","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Meat-free chicken-style pieces","popular":false,"pork":false},"falafel":{"n":"Falafel","c":"Plant protein","u":"g","animal":"plant","allergens":["sesame"],"refresh":"3d","search":"Falafel","popular":false,"pork":false},"edamame":{"n":"Edamame beans","c":"Plant protein","u":"g","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Edamame beans","popular":false,"pork":false},"blackbeans":{"n":"Black beans","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Black beans","popular":false,"pork":false},"cannellini":{"n":"Cannellini beans","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Cannellini beans","popular":false,"pork":false},"butterbeans":{"n":"Butter beans","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Butter beans","popular":false,"pork":false},"mixedbeans":{"n":"Mixed beans","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Mixed beans","popular":false,"pork":false},"greenlentils":{"n":"Green lentils","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Green lentils","popular":false,"pork":false},"puylentils":{"n":"Puy lentils","c":"Plant protein","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Puy lentils","popular":false,"pork":false},"mozzarella":{"n":"Mozzarella","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Mozzarella","popular":false,"pork":false},"parmesan":{"n":"Parmesan","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Parmesan","popular":false,"pork":false},"feta":{"n":"Feta","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Feta","popular":false,"pork":false},"halloumi":{"n":"Halloumi","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Halloumi","popular":false,"pork":false},"greekyoghurt":{"n":"Greek yoghurt","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Greek yoghurt","popular":false,"pork":false},"plainyoghurt":{"n":"Natural yoghurt","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Natural yoghurt","popular":false,"pork":false},"cremefraiche":{"n":"Crème fraîche","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Crème fraîche","popular":false,"pork":false},"doublecream":{"n":"Double cream","c":"Dairy","u":"ml","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Double cream","popular":false,"pork":false},"sourcream":{"n":"Sour cream","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Sour cream","popular":false,"pork":false},"butter":{"n":"Butter","c":"Dairy","u":"g","animal":"dairy","allergens":["milk"],"refresh":"daily","search":"Butter","popular":false,"pork":false},"oatmilk":{"n":"Oat drink","c":"Dairy alternatives","u":"ml","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Oat drink","popular":true,"pork":false},"soymilk":{"n":"Soya drink","c":"Dairy alternatives","u":"ml","animal":"plant","allergens":["soy"],"refresh":"3d","search":"Soya drink","popular":false,"pork":false},"almondmilk":{"n":"Almond drink","c":"Dairy alternatives","u":"ml","animal":"plant","allergens":["tree_nuts"],"refresh":"3d","search":"Almond drink","popular":false,"pork":false},"coconutdrink":{"n":"Coconut drink","c":"Dairy alternatives","u":"ml","animal":"plant","allergens":[],"refresh":"3d","search":"Coconut drink","popular":false,"pork":false},"dairyfreecheese":{"n":"Dairy-free grated cheese","c":"Dairy alternatives","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Dairy-free grated cheese","popular":true,"pork":false},"dairyfreeblock":{"n":"Dairy-free cheese block","c":"Dairy alternatives","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Dairy-free cheese block","popular":false,"pork":false},"plantcreamcheese":{"n":"Plant-based soft cheese","c":"Dairy alternatives","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Plant-based soft cheese","popular":true,"pork":false},"plantcream":{"n":"Plant-based cream","c":"Dairy alternatives","u":"ml","animal":"plant","allergens":[],"refresh":"3d","search":"Plant-based cream","popular":false,"pork":false},"dairyfreeyoghurt":{"n":"Dairy-free yoghurt","c":"Dairy alternatives","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Dairy-free yoghurt","popular":true,"pork":false},"plantspread":{"n":"Plant-based spread","c":"Dairy alternatives","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Plant-based spread","popular":false,"pork":false},"veganpesto":{"n":"Vegan pesto","c":"Dairy alternatives","u":"g","animal":"plant","allergens":["tree_nuts"],"refresh":"3d","search":"Vegan pesto","popular":false,"pork":false},"basmati":{"n":"Basmati rice","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Basmati rice","popular":false,"pork":false},"longgrain":{"n":"Long grain rice","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Long grain rice","popular":false,"pork":false},"brownrice":{"n":"Brown rice","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Brown rice","popular":false,"pork":false},"arborio":{"n":"Risotto rice","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Risotto rice","popular":false,"pork":false},"quinoa":{"n":"Quinoa","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Quinoa","popular":false,"pork":false},"bulgur":{"n":"Bulgur wheat","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Bulgur wheat","popular":false,"pork":false},"orzo":{"n":"Orzo pasta","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Orzo pasta","popular":false,"pork":false},"penne":{"n":"Penne pasta","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Penne pasta","popular":false,"pork":false},"fusilli":{"n":"Fusilli pasta","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Fusilli pasta","popular":false,"pork":false},"macaroni":{"n":"Macaroni","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Macaroni","popular":false,"pork":false},"lasagne":{"n":"Lasagne sheets","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Lasagne sheets","popular":false,"pork":false},"gnocchi":{"n":"Potato gnocchi","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Potato gnocchi","popular":false,"pork":false},"eggnoodles":{"n":"Egg noodles","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten","egg"],"refresh":"weekly","search":"Egg noodles","popular":false,"pork":false},"ricenoodles":{"n":"Rice noodles","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Rice noodles","popular":false,"pork":false},"udon":{"n":"Udon noodles","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Udon noodles","popular":false,"pork":false},"ramen":{"n":"Ramen noodles","c":"Cupboard","u":"g","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Ramen noodles","popular":false,"pork":false},"polenta":{"n":"Polenta","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Polenta","popular":false,"pork":false},"pitta":{"n":"Pitta breads","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Pitta breads","popular":false,"pork":false},"bagels":{"n":"Bagels","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Bagels","popular":false,"pork":false},"rolls":{"n":"Bread rolls","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Bread rolls","popular":false,"pork":false},"ciabatta":{"n":"Ciabatta rolls","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Ciabatta rolls","popular":false,"pork":false},"sourdough":{"n":"Sourdough loaf","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Sourdough loaf","popular":false,"pork":false},"flatbreads":{"n":"Flatbreads","c":"Bakery","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Flatbreads","popular":false,"pork":false},"tortillas":{"n":"Corn tortillas","c":"Bakery","u":"each","animal":"plant","allergens":[],"refresh":"3d","search":"Corn tortillas","popular":false,"pork":false},"gfpasta":{"n":"Gluten-free pasta","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free pasta","popular":true,"pork":false},"gfspaghetti":{"n":"Gluten-free spaghetti","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free spaghetti","popular":true,"pork":false},"gfnoodles":{"n":"Gluten-free noodles","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free noodles","popular":false,"pork":false},"gfbread":{"n":"Gluten-free bread","c":"Free From","u":"slice","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free bread","popular":true,"pork":false},"gfwraps":{"n":"Gluten-free wraps","c":"Free From","u":"each","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free wraps","popular":true,"pork":false},"gfbuns":{"n":"Gluten-free burger buns","c":"Free From","u":"each","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free burger buns","popular":false,"pork":false},"gfnaan":{"n":"Gluten-free naan","c":"Free From","u":"each","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free naan","popular":false,"pork":false},"gfflour":{"n":"Gluten-free plain flour","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free plain flour","popular":true,"pork":false},"gfcrumbs":{"n":"Gluten-free breadcrumbs","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free breadcrumbs","popular":false,"pork":false},"gfcereal":{"n":"Gluten-free cereal","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free cereal","popular":false,"pork":false},"gfoats":{"n":"Gluten-free oats","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free oats","popular":true,"pork":false},"gfcouscous":{"n":"Gluten-free couscous alternative","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free couscous alternative","popular":false,"pork":false},"gfcrackers":{"n":"Gluten-free crackers","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free crackers","popular":false,"pork":false},"gfbiscuits":{"n":"Gluten-free biscuits","c":"Free From","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Gluten-free biscuits","popular":false,"pork":false},"tomatoes":{"n":"Tomatoes","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Tomatoes","popular":true,"pork":false},"cherrytomatoes":{"n":"Cherry tomatoes","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Cherry tomatoes","popular":false,"pork":false},"cucumber":{"n":"Cucumber","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Cucumber","popular":true,"pork":false},"aubergine":{"n":"Aubergine","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Aubergine","popular":false,"pork":false},"sweetpotatoes":{"n":"Sweet potatoes","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Sweet potatoes","popular":false,"pork":false},"cabbage":{"n":"Cabbage","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Cabbage","popular":false,"pork":false},"cauliflower":{"n":"Cauliflower","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Cauliflower","popular":false,"pork":false},"greenbeans":{"n":"Green beans","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Green beans","popular":false,"pork":false},"kale":{"n":"Kale","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Kale","popular":false,"pork":false},"leeks":{"n":"Leeks","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Leeks","popular":false,"pork":false},"celery":{"n":"Celery","c":"Produce","u":"each","animal":"plant","allergens":["celery"],"refresh":"daily","search":"Celery","popular":false,"pork":false},"springonions":{"n":"Spring onions","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Spring onions","popular":false,"pork":false},"garlic":{"n":"Garlic","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Garlic","popular":true,"pork":false},"ginger":{"n":"Fresh ginger","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Fresh ginger","popular":false,"pork":false},"chillies":{"n":"Fresh chillies","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Fresh chillies","popular":false,"pork":false},"avocado":{"n":"Avocados","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Avocados","popular":false,"pork":false},"saladleaves":{"n":"Salad leaves","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Salad leaves","popular":false,"pork":false},"butternut":{"n":"Butternut squash","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Butternut squash","popular":false,"pork":false},"parsnips":{"n":"Parsnips","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Parsnips","popular":false,"pork":false},"beetroot":{"n":"Cooked beetroot","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Cooked beetroot","popular":false,"pork":false},"freshcorn":{"n":"Corn on the cob","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Corn on the cob","popular":false,"pork":false},"oranges":{"n":"Oranges","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Oranges","popular":false,"pork":false},"pears":{"n":"Pears","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Pears","popular":false,"pork":false},"grapes":{"n":"Grapes","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Grapes","popular":false,"pork":false},"strawberries":{"n":"Strawberries","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Strawberries","popular":false,"pork":false},"blueberries":{"n":"Blueberries","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Blueberries","popular":false,"pork":false},"raspberries":{"n":"Raspberries","c":"Produce","u":"g","animal":"plant","allergens":[],"refresh":"daily","search":"Raspberries","popular":false,"pork":false},"lemons":{"n":"Lemons","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Lemons","popular":true,"pork":false},"limes":{"n":"Limes","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Limes","popular":false,"pork":false},"mango":{"n":"Mango","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Mango","popular":false,"pork":false},"pineapple":{"n":"Pineapple","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Pineapple","popular":false,"pork":false},"melon":{"n":"Melon","c":"Produce","u":"each","animal":"plant","allergens":[],"refresh":"daily","search":"Melon","popular":false,"pork":false},"tomatopuree":{"n":"Tomato purée","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Tomato purée","popular":true,"pork":false},"coconutmilk":{"n":"Coconut milk","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Coconut milk","popular":false,"pork":false},"sweetcorn_tin":{"n":"Tinned sweetcorn","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Tinned sweetcorn","popular":false,"pork":false},"ketchup":{"n":"Tomato ketchup","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Tomato ketchup","popular":false,"pork":false},"mustard":{"n":"Mustard","c":"Cupboard","u":"g","animal":"plant","allergens":["mustard"],"refresh":"weekly","search":"Mustard","popular":false,"pork":false},"worcester":{"n":"Worcestershire sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":["fish","gluten"],"refresh":"weekly","search":"Worcestershire sauce","popular":false,"pork":false},"hoisin":{"n":"Hoisin sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":["soy","gluten"],"refresh":"weekly","search":"Hoisin sauce","popular":false,"pork":false},"teriyaki":{"n":"Teriyaki sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":["soy","gluten"],"refresh":"weekly","search":"Teriyaki sauce","popular":false,"pork":false},"sweetchilli":{"n":"Sweet chilli sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Sweet chilli sauce","popular":false,"pork":false},"hotsauce":{"n":"Hot sauce","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Hot sauce","popular":false,"pork":false},"redpesto":{"n":"Red pesto","c":"Cupboard","u":"g","animal":"plant","allergens":["milk","tree_nuts"],"refresh":"weekly","search":"Red pesto","popular":false,"pork":false},"greenpesto":{"n":"Green pesto","c":"Cupboard","u":"g","animal":"plant","allergens":["milk","tree_nuts"],"refresh":"weekly","search":"Green pesto","popular":false,"pork":false},"currypaste":{"n":"Curry paste","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Curry paste","popular":false,"pork":false},"tikkasauce":{"n":"Tikka cooking sauce","c":"Cupboard","u":"g","animal":"plant","allergens":["milk"],"refresh":"weekly","search":"Tikka cooking sauce","popular":false,"pork":false},"kormasauce":{"n":"Korma cooking sauce","c":"Cupboard","u":"g","animal":"plant","allergens":["milk","tree_nuts"],"refresh":"weekly","search":"Korma cooking sauce","popular":false,"pork":false},"vinegar":{"n":"Malt vinegar","c":"Cupboard","u":"ml","animal":"plant","allergens":["gluten"],"refresh":"weekly","search":"Malt vinegar","popular":false,"pork":false},"balsamic":{"n":"Balsamic vinegar","c":"Cupboard","u":"ml","animal":"plant","allergens":["sulphites"],"refresh":"weekly","search":"Balsamic vinegar","popular":false,"pork":false},"oliveoil":{"n":"Olive oil","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Olive oil","popular":false,"pork":false},"vegoil":{"n":"Vegetable oil","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Vegetable oil","popular":false,"pork":false},"sesameoil":{"n":"Sesame oil","c":"Cupboard","u":"ml","animal":"plant","allergens":["sesame"],"refresh":"weekly","search":"Sesame oil","popular":false,"pork":false},"tamari":{"n":"Gluten-free tamari","c":"Cupboard","u":"ml","animal":"plant","allergens":["soy"],"refresh":"weekly","search":"Gluten-free tamari","popular":false,"pork":false},"veganmayo":{"n":"Vegan mayonnaise","c":"Cupboard","u":"ml","animal":"plant","allergens":[],"refresh":"weekly","search":"Vegan mayonnaise","popular":true,"pork":false},"paprika":{"n":"Paprika","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Paprika","popular":false,"pork":false},"smokedpaprika":{"n":"Smoked paprika","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Smoked paprika","popular":false,"pork":false},"cumin":{"n":"Ground cumin","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Ground cumin","popular":false,"pork":false},"coriander":{"n":"Ground coriander","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Ground coriander","popular":false,"pork":false},"oregano":{"n":"Dried oregano","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Dried oregano","popular":false,"pork":false},"basil":{"n":"Dried basil","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Dried basil","popular":false,"pork":false},"thyme":{"n":"Dried thyme","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Dried thyme","popular":false,"pork":false},"rosemary":{"n":"Dried rosemary","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Dried rosemary","popular":false,"pork":false},"mixedherbs":{"n":"Mixed herbs","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Mixed herbs","popular":false,"pork":false},"garammasala":{"n":"Garam masala","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Garam masala","popular":false,"pork":false},"currypowder":{"n":"Curry powder","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Curry powder","popular":false,"pork":false},"turmeric":{"n":"Turmeric","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Turmeric","popular":false,"pork":false},"cinnamon":{"n":"Ground cinnamon","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Ground cinnamon","popular":false,"pork":false},"chillipowder":{"n":"Chilli powder","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Chilli powder","popular":false,"pork":false},"garlicgranules":{"n":"Garlic granules","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Garlic granules","popular":false,"pork":false},"blackpepper":{"n":"Black pepper","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Black pepper","popular":false,"pork":false},"salt":{"n":"Salt","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Salt","popular":false,"pork":false},"granola":{"n":"Granola","c":"Breakfast","u":"g","animal":"plant","allergens":["gluten","tree_nuts"],"refresh":"3d","search":"Granola","popular":false,"pork":false},"cornflakes":{"n":"Corn flakes","c":"Breakfast","u":"g","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Corn flakes","popular":false,"pork":false},"wheatbiscuits":{"n":"Wheat biscuits","c":"Breakfast","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Wheat biscuits","popular":false,"pork":false},"peanutbutter":{"n":"Peanut butter","c":"Breakfast","u":"g","animal":"plant","allergens":["peanuts"],"refresh":"3d","search":"Peanut butter","popular":false,"pork":false},"jam":{"n":"Jam","c":"Breakfast","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Jam","popular":true,"pork":false},"honey":{"n":"Honey","c":"Breakfast","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Honey","popular":false,"pork":false},"crackers":{"n":"Crackers","c":"Snacks","u":"g","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Crackers","popular":false,"pork":false},"ricecakes":{"n":"Rice cakes","c":"Snacks","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Rice cakes","popular":false,"pork":false},"hummus":{"n":"Hummus","c":"Snacks","u":"g","animal":"plant","allergens":["sesame"],"refresh":"3d","search":"Hummus","popular":true,"pork":false},"raisins":{"n":"Raisins","c":"Snacks","u":"g","animal":"plant","allergens":[],"refresh":"3d","search":"Raisins","popular":false,"pork":false},"almonds":{"n":"Almonds","c":"Snacks","u":"g","animal":"plant","allergens":["tree_nuts"],"refresh":"3d","search":"Almonds","popular":false,"pork":false},"mixednuts":{"n":"Mixed nuts","c":"Snacks","u":"g","animal":"plant","allergens":["tree_nuts","peanuts"],"refresh":"3d","search":"Mixed nuts","popular":false,"pork":false},"pretzels":{"n":"Pretzels","c":"Snacks","u":"g","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Pretzels","popular":false,"pork":false},"oatbars":{"n":"Oat bars","c":"Snacks","u":"each","animal":"plant","allergens":["gluten"],"refresh":"3d","search":"Oat bars","popular":false,"pork":false},"cornflour":{"n":"Cornflour","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Cornflour","popular":false,"pork":false},"bicarb":{"n":"Bicarbonate of soda","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Bicarbonate of soda","popular":false,"pork":false},"bakingpowder":{"n":"Baking powder","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Baking powder","popular":false,"pork":false},"sugar":{"n":"Granulated sugar","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Granulated sugar","popular":false,"pork":false},"brownsugar":{"n":"Brown sugar","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Brown sugar","popular":false,"pork":false},"cocoa":{"n":"Cocoa powder","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Cocoa powder","popular":false,"pork":false},"eggreplacer":{"n":"Egg replacer","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Egg replacer","popular":false,"pork":false},"nutritionalyeast":{"n":"Nutritional yeast","c":"Cupboard","u":"g","animal":"plant","allergens":[],"refresh":"weekly","search":"Nutritional yeast","popular":false,"pork":false}};
// Curated illustrative stock photographs and original Farefully AI-generated recipe illustrations.
// Stock images are credited in recipe details; generated illustrations are explicitly labelled.
// Photo is illustrative: preparation, portions, ingredients and allergens may differ.
const RECIPE_PHOTOS=Object.freeze({
  shepherdclassic:{"src":"/app/recipe-images/shepherdclassic.webp","by":"Farefully","source":"/app/recipe-images/shepherdclassic.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  chickenleekpastrypie:{"src":"/app/recipe-images/chickenleekpastrypie.webp","by":"Farefully","source":"/app/recipe-images/chickenleekpastrypie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  beefstewdumplings:{"src":"/app/recipe-images/beefstewdumplings.webp","by":"Farefully","source":"/app/recipe-images/beefstewdumplings.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  lambhotpotclassic:{"src":"/app/recipe-images/lambhotpotclassic.webp","by":"Farefully","source":"/app/recipe-images/lambhotpotclassic.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  roastporkloin:{"src":"/app/recipe-images/roastporkloin.webp","by":"Farefully","source":"/app/recipe-images/roastporkloin.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  chickenescalopemash:{"src":"/app/recipe-images/chickenescalopemash.webp","by":"Farefully","source":"/app/recipe-images/chickenescalopemash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  minceonionmash:{"src":"/app/recipe-images/minceonionmash.webp","by":"Farefully","source":"/app/recipe-images/minceonionmash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  broccolimacaroni:{"src":"/app/recipe-images/broccolimacaroni.webp","by":"Farefully","source":"/app/recipe-images/broccolimacaroni.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  leekpotatosoup:{"src":"/app/recipe-images/leekpotatosoup.webp","by":"Farefully","source":"/app/recipe-images/leekpotatosoup.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of the named family dinner; presentation and exact ingredients may differ."},
  fish:{src:'https://images.unsplash.com/photo-1678969406337-1869bb0c0dc4?auto=format&fit=crop&w=1100&q=74',by:"Haseeb Modi",source:'https://unsplash.com/photos/a-white-plate-topped-with-french-fries-and-other-foods-9fUCAqck4Zs'},
  roast:{src:'https://images.unsplash.com/photo-1720983197848-39f51a5e4544?auto=format&fit=crop&w=1100&q=74',by:"Sue Winston",source:'https://unsplash.com/photos/a-white-plate-topped-with-different-types-of-food-1WCLIjfXDeg'},
  bolognese:{src:'https://images.unsplash.com/photo-1761545832779-bc0b4290fc5e?auto=format&fit=crop&w=1100&q=74',by:"Zayed Ahmed Zadu",source:'https://unsplash.com/photos/spaghetti-bolognese-served-on-a-teal-plate-with-garnishes-rQCBC9EgoDE'},
  meatballs:{src:'https://images.unsplash.com/photo-1714383611462-f730359f9145?auto=format&fit=crop&w=1100&q=74',by:"Pablo Arroyo",source:'https://unsplash.com/photos/a-plate-of-spaghetti-with-meatballs-on-it-F3Ubth-HgMM'},
  fajitas:{src:'https://images.unsplash.com/photo-1756521973435-4e4e1d2884b7?auto=format&fit=crop&w=1100&q=74',by:"Hybrid Storytellers",source:'https://unsplash.com/photos/chicken-fajitas-with-onions-peppers-and-sour-cream-R8XWXFgz9fQ'},
  maccheese:{src:'https://images.unsplash.com/photo-1667499989723-c4ab9549d63c?auto=format&fit=crop&w=1100&q=74',by:"Leanna Myers",source:'https://unsplash.com/photos/a-bowl-of-macaroni-and-cheese-Vkx_ZpQwQgE'},
  eggfriedrice:{src:'https://images.unsplash.com/photo-1687020835955-59528e8c91dd?auto=format&fit=crop&w=1100&q=74',by:"Uday Agastya",source:'https://unsplash.com/photos/a-close-up-of-a-plate-of-food-on-a-table-XiPhmoXDCQ8'},
  mixedbeanchilli:{src:'https://images.unsplash.com/photo-1627906327792-4ede6149189f?auto=format&fit=crop&w=1100&q=74',by:"Frank Holleman",source:'https://unsplash.com/photos/vegetable-dish-on-white-ceramic-bowl-Sw7HoZQaKT8'},
  salmonrice:{src:'https://images.unsplash.com/photo-1638502182261-7be714a565ce?auto=format&fit=crop&w=1100&q=74',by:"Huyen Bui",source:'https://unsplash.com/photos/a-bowl-of-food-on-a-wooden-board-DqnkZIUL3e4'},
  chickenalfredo:{src:'https://images.unsplash.com/photo-1748012199673-d990c72aaa57?auto=format&fit=crop&w=1100&q=74',by:"Sanket Deorukhkar",source:'https://unsplash.com/photos/chicken-dish-with-vegetables-and-a-side-8Rdkc11wFtk'},
  rice:{src:'https://images.unsplash.com/photo-1762631383628-77f92d18b184?auto=format&fit=crop&w=1100&q=74',by:"Joe Boshra",source:'https://unsplash.com/photos/healthy-chicken-and-rice-bowl-with-fresh-vegetables-tB2MPTiSrsg'},
  pasta:{src:'https://images.pexels.com/photos/38090650/pexels-photo-38090650.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Muhammad Khawar Nazir",source:'https://www.pexels.com/photo/delicious-baked-macaroni-in-glass-dish-38090650/',provider:'Pexels',note:"Representative baked pasta; individual ingredients may differ."},
  chickenbacon:{src:'https://images.pexels.com/photos/12557555/pexels-photo-12557555.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Alejandro Aznar",source:'https://www.pexels.com/photo/close-up-photo-of-delicious-pasta-12557555/',provider:'Pexels',note:"Creamy bacon pasta; chicken may not be visible."},
  sausagecass:{src:'https://images.pexels.com/photos/9201962/pexels-photo-9201962.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Erik Mclean",source:'https://www.pexels.com/photo/delicious-beans-with-bits-of-sausages-in-a-pan-9201962/',provider:'Pexels',note:"Sausages and beans cooked in a pan."},
  sausagetray:{src:'https://images.pexels.com/photos/37275057/pexels-photo-37275057.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"cami",source:'https://www.pexels.com/photo/rustic-potato-and-sausage-dish-on-checkered-cloth-37275057/',provider:'Pexels',note:"Roasted sausage and potatoes; vegetables may differ."},
  burgers:{src:'https://images.pexels.com/photos/14509069/pexels-photo-14509069.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Ruben Dao Cuentas",source:'https://www.pexels.com/photo/beef-burger-with-tomato-and-lettuce-14509069/',provider:'Pexels',note:"Illustrative cooked beef burger."},
  chickenburgers:{src:'https://images.pexels.com/photos/1431305/pexels-photo-1431305.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Anush Gorak",source:'https://www.pexels.com/photo/chicken-burger-with-fries-1431305/',provider:'Pexels',note:"Burger served with fries rather than the recipe's wedges."},
  tunapasta:{src:'https://images.pexels.com/photos/35622190/pexels-photo-35622190.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"bams awey",source:'https://www.pexels.com/photo/creamy-baked-pasta-dish-on-white-napkin-35622190/',provider:'Pexels',note:"Representative baked pasta; tuna is not verified as pictured."},
  vegpastabake:{src:'https://images.pexels.com/photos/34567494/pexels-photo-34567494.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Tanha Tamanna Syed",source:'https://www.pexels.com/photo/cheesy-baked-pasta-with-olives-and-peppers-34567494/',provider:'Pexels',note:"Illustrative vegetarian pasta bake with peppers."},
  chickpeacurry:{src:'https://images.pexels.com/photos/6544375/pexels-photo-6544375.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Alesia Kozik",source:'https://www.pexels.com/photo/food-healthy-beans-dinner-6544375/',provider:'Pexels',note:"Chickpea and rice curry bowl."},
  fishpie:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Fish_Pie.jpg?width=1100',by:'Atelier Joly',source:'https://commons.wikimedia.org/wiki/File:Fish_Pie.jpg',provider:'Wikimedia Commons',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',note:'Traditional fish pie with mashed potato topping; includes peas.'},
  tunajackets:{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Baked_potato_with_tuna%2C_sweetcorn_and_mayonnaise_-_Waitrose_caf%C3%A9%2C_Worthing_2025-12-11.jpg?width=1100',by:'Andy Li',source:'https://commons.wikimedia.org/wiki/File:Baked_potato_with_tuna,_sweetcorn_and_mayonnaise_-_Waitrose_caf%C3%A9,_Worthing_2025-12-11.jpg',provider:'Wikimedia Commons',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',note:'Baked potato with tuna, sweetcorn and mayonnaise.'},
  jacket:{src:'https://images.unsplash.com/photo-1730312382526-9a2e7bc1537c?auto=format&fit=crop&w=1100&q=74',by:'Gennady Zakharin',source:'https://unsplash.com/photos/a-white-plate-topped-with-a-baked-potato-covered-in-beans-7N2zWBNJ_Hw',provider:'Unsplash',note:'Baked potato topped with beans; cheese may differ.'},
  omelette:{src:'https://images.pexels.com/photos/37287421/pexels-photo-37287421.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"The Findin Pixels",source:'https://www.pexels.com/photo/close-up-of-omelette-with-peas-and-tomato-sauce-37287421/',provider:'Pexels',note:"Omelette with peas; the wedges and cheese in this recipe are not shown."},
  fishrice:{src:'https://images.pexels.com/photos/5041493/pexels-photo-5041493.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Jesus Cabrera",source:'https://www.pexels.com/photo/fried-fish-with-vegetables-and-rice-on-white-ceramic-plate-5041493/',provider:'Pexels',note:"Fish, rice and vegetables are pictured; the recipe uses crumb-coated white fish."},
  eggchipspeas2:{src:'https://images.pexels.com/photos/4393015/pexels-photo-4393015.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Spencer Davis",source:'https://www.pexels.com/photo/close-up-of-a-meal-4393015/',provider:'Pexels',note:"Egg and chips are pictured; this recipe also includes green peas."},
  tunafishcakeshome:{src:'https://images.pexels.com/photos/8732583/pexels-photo-8732583.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Andi Farruku",source:'https://www.pexels.com/photo/a-close-up-shot-of-fried-fish-cakes-on-a-wooden-board-8732583/',provider:'Pexels',note:"Cooked fishcakes are pictured; tuna, potato filling and peas are not verified in the photo."},
  baconeggskillet:{src:'https://images.pexels.com/photos/1412010/pexels-photo-1412010.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"freestocks.org",source:'https://www.pexels.com/photo/eggs-with-meat-in-cooking-pan-1412010/',provider:'Pexels',note:"Bacon and eggs in a skillet; potatoes and peas are not shown."},
  breakfastdinner:{src:'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Julian Jagtenberg",source:'https://www.pexels.com/photo/fried-egg-and-bread-pklatter-103124/',provider:'Pexels',note:"Fried eggs, baked beans and toast are pictured; plating and extras may differ."},
  roastchickenleft:{src:'https://images.pexels.com/photos/32023530/pexels-photo-32023530.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Helen Brudna",source:'https://www.pexels.com/photo/delicious-roast-chicken-with-fresh-vegetables-32023530/',provider:'Pexels',note:"Roasted chicken with vegetables; this recipe repurposes chicken into a leftovers bowl."},
  beefshepherdwraps:{src:'https://static.wixstatic.com/media/88ce25_c96f0e1ad3c344588e4854931f6d9ec9~mv2.jpg',by:'Farefully',source:'https://static.wixstatic.com/media/88ce25_c96f0e1ad3c344588e4854931f6d9ec9~mv2.jpg',provider:'Farefully',generated:true,note:"AI-generated recipe illustration featuring beef mince, mashed potato and peas in toasted wraps. Garnishes shown may not be part of the recipe."},
  eggchickpeacurry:{src:'https://images.pexels.com/photos/8625813/pexels-photo-8625813.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Pranjall Kumar",source:'https://www.pexels.com/photo/green-masala-egg-curry-dish-in-bowl-8625813/',provider:'Pexels',note:"Egg curry with spinach is pictured; the actual recipe also contains chickpeas and rice."},
  porkchopsmash:{src:'https://images.pexels.com/photos/17628617/pexels-photo-17628617.jpeg?auto=compress&cs=tinysrgb&w=1100',by:"Valeria Boltneva",source:'https://www.pexels.com/photo/pork-chop-and-potatoes-17628617/',provider:'Pexels',note:"Pork chop and mashed potatoes are pictured; the recipe also serves green beans."},
  beefburgerbowl:{src:'https://static.wixstatic.com/media/88ce25_0bb6cd3a41324ac7b7d228addb6b24ee~mv2.jpg',by:'Farefully',source:'https://static.wixstatic.com/media/88ce25_0bb6cd3a41324ac7b7d228addb6b24ee~mv2.jpg',provider:'Farefully',generated:true,note:"AI-generated recipe illustration featuring cooked beef mince, lettuce, cheddar cheese, salsa and potato wedges. Additional vegetables pictured are not necessarily part of the recipe."},
  chillijackets2:{src:'https://images.unsplash.com/photo-1729450411251-172daa989d61?auto=format&fit=crop&w=1100&q=74',by:'Deepthi Clicks',source:'https://unsplash.com/photos/a-table-topped-with-bowls-filled-with-food-1_uLJ-gMEHQ',provider:'Unsplash',note:'Beef-and-bean chilli is pictured alongside a baked potato; the recipe serves chilli on top of the jacket potato.'},
  toad:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Toad_in_the_hole1.jpg?width=1100",by:"Jerry Pank",source:"https://commons.wikimedia.org/wiki/File:Toad_in_the_hole1.jpg",provider:"Wikimedia Commons",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",note:"Sausages baked in Yorkshire pudding batter; serve the Farefully recipe with peas and gravy as instructed."},
  chickenpie:{src:"https://images.pexels.com/photos/39070797/pexels-photo-39070797.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"Mayara Caroline Mombelli",source:"https://www.pexels.com/photo/delicious-chicken-pot-pie-on-orange-plate-39070797/",provider:"Pexels",note:"A golden chicken pot pie with visible filling; Farefully uses mixed vegetables and ready-rolled pastry."},
  traychicken:{src:"https://images.pexels.com/photos/4589140/pexels-photo-4589140.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"ArtHouse Studio",source:"https://www.pexels.com/photo/cooked-chicken-with-potatoes-on-black-metal-tray-4589140/",provider:"Pexels",note:"Oven-roasted chicken and vegetables on a tray; the exact mix of carrots, peppers and onions may differ."},
  salmonpotatoes:{src:"https://images.pexels.com/photos/20182310/pexels-photo-20182310.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"Valeria Boltneva",source:"https://www.pexels.com/photo/potatoes-fish-and-broccoli-in-a-dish-20182310/",provider:"Pexels",note:"Cooked salmon, broccoli and potatoes; restaurant sauce and plating may differ from the simple Farefully meal."},
  chickennoodles:{src:"https://images.pexels.com/photos/27640566/pexels-photo-27640566.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"Leonardo Aquino",source:"https://www.pexels.com/photo/a-bowl-of-noodles-with-vegetables-and-meat-27640566/",provider:"Pexels",note:"Chicken stir-fry noodles with vegetables; sauce and vegetable selection may differ."},
  enchiladas:{src:"https://images.pexels.com/photos/5840311/pexels-photo-5840311.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"ROMAN ODINTSOV",source:"https://www.pexels.com/photo/close-up-of-food-on-plate-on-table-5840311/",provider:"Pexels",note:"Enchiladas covered with sauce and cheese; the stock photograph does not verify beef inside the tortillas."},
  fishtacos:{src:"https://images.pexels.com/photos/35983504/pexels-photo-35983504.jpeg?auto=compress&cs=tinysrgb&w=1100",by:"Matthew Baxter",source:"https://www.pexels.com/photo/crispy-fish-taco-with-fresh-salsa-on-dark-plate-35983504/",provider:"Pexels",note:"Crispy fish taco with lettuce and salsa; presentation and garnishes may differ."},
  gammonegg:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Egg_beans_gammon_and_chips_at_Stable_Yard_Hatfield_House_Hertfordshire_England.jpg?width=1100",by:"Acabashi",source:"https://commons.wikimedia.org/wiki/File:Egg_beans_gammon_and_chips_at_Stable_Yard_Hatfield_House_Hertfordshire_England.jpg",provider:"Wikimedia Commons",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",note:"Gammon with eggs and chips is pictured; the photo includes baked beans instead of the peas in Farefully's recipe."},
  pizza:{"src":"/app/recipe-images/pizza.webp","by":"Farefully","source":"/app/recipe-images/pizza.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tortilla pizzas. Presentation may differ."},
  beefpastabake:{"src":"/app/recipe-images/beefpastabake.webp","by":"Farefully","source":"/app/recipe-images/beefpastabake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy beef pasta bake. Presentation may differ."},
  chilli:{"src":"/app/recipe-images/chilli.webp","by":"Farefully","source":"/app/recipe-images/chilli.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Mild beef chilli & rice. Presentation may differ."},
  stroganoff:{"src":"/app/recipe-images/stroganoff.webp","by":"Farefully","source":"/app/recipe-images/stroganoff.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Creamy beef & mushroom rice. Presentation may differ."},
  mincehash:{"src":"/app/recipe-images/mincehash.webp","by":"Farefully","source":"/app/recipe-images/mincehash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & potato hash. Presentation may differ."},
  pestopasta:{"src":"/app/recipe-images/pestopasta.webp","by":"Farefully","source":"/app/recipe-images/pestopasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken pesto pasta. Presentation may differ."},
  tomatochickenpasta:{"src":"/app/recipe-images/tomatochickenpasta.webp","by":"Farefully","source":"/app/recipe-images/tomatochickenpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken tomato pasta. Presentation may differ."},
  friedrice:{"src":"/app/recipe-images/friedrice.webp","by":"Farefully","source":"/app/recipe-images/friedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken egg fried rice. Presentation may differ."},
  chickenwraps:{"src":"/app/recipe-images/chickenwraps.webp","by":"Farefully","source":"/app/recipe-images/chickenwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken salad wraps. Presentation may differ."},
  porknoodles:{"src":"/app/recipe-images/porknoodles.webp","by":"Farefully","source":"/app/recipe-images/porknoodles.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork & vegetable noodles. Presentation may differ."},
  hampasta:{"src":"/app/recipe-images/hampasta.webp","by":"Farefully","source":"/app/recipe-images/hampasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Ham & cheese pasta bake. Presentation may differ."},
  gammonroast:{"src":"/app/recipe-images/gammonroast.webp","by":"Farefully","source":"/app/recipe-images/gammonroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Gammon roast dinner. Presentation may differ."},
  tomatofish:{"src":"/app/recipe-images/tomatofish.webp","by":"Farefully","source":"/app/recipe-images/tomatofish.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato fish & rice. Presentation may differ."},
  fishwraps:{"src":"/app/recipe-images/fishwraps.webp","by":"Farefully","source":"/app/recipe-images/fishwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Fish finger wraps. Presentation may differ."},
  lentilbolo:{"src":"/app/recipe-images/lentilbolo.webp","by":"Farefully","source":"/app/recipe-images/lentilbolo.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lentil bolognese. Presentation may differ."},
  beanwraps:{"src":"/app/recipe-images/beanwraps.webp","by":"Farefully","source":"/app/recipe-images/beanwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy bean wraps. Presentation may differ."},
  chickpeacouscous:{"src":"/app/recipe-images/chickpeacouscous.webp","by":"Farefully","source":"/app/recipe-images/chickpeacouscous.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chickpea couscous bowls. Presentation may differ."},
  vegnoodles:{"src":"/app/recipe-images/vegnoodles.webp","by":"Farefully","source":"/app/recipe-images/vegnoodles.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable noodles. Presentation may differ."},
  soychicken:{"src":"/app/recipe-images/soychicken.webp","by":"Farefully","source":"/app/recipe-images/soychicken.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Soy chicken rice bowls. Presentation may differ."},
  chickencouscous:{"src":"/app/recipe-images/chickencouscous.webp","by":"Farefully","source":"/app/recipe-images/chickencouscous.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken couscous bowls. Presentation may differ."},
  bbqchicken:{"src":"/app/recipe-images/bbqchicken.webp","by":"Farefully","source":"/app/recipe-images/bbqchicken.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of BBQ chicken wraps. Presentation may differ."},
  chickenricebake:{"src":"/app/recipe-images/chickenricebake.webp","by":"Farefully","source":"/app/recipe-images/chickenricebake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy chicken rice bake. Presentation may differ."},
  sausagepasta:{"src":"/app/recipe-images/sausagepasta.webp","by":"Farefully","source":"/app/recipe-images/sausagepasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage tomato pasta. Presentation may differ."},
  sausagefriedrice:{"src":"/app/recipe-images/sausagefriedrice.webp","by":"Farefully","source":"/app/recipe-images/sausagefriedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage fried rice. Presentation may differ."},
  sausagehotpot:{"src":"/app/recipe-images/sausagehotpot.webp","by":"Farefully","source":"/app/recipe-images/sausagehotpot.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage & bean hotpot. Presentation may differ."},
  porkmeatballs:{"src":"/app/recipe-images/porkmeatballs.webp","by":"Farefully","source":"/app/recipe-images/porkmeatballs.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork meatballs & pasta. Presentation may differ."},
  porktacos:{"src":"/app/recipe-images/porktacos.webp","by":"Farefully","source":"/app/recipe-images/porktacos.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork tacos. Presentation may differ."},
  tomatocheesepasta:{"src":"/app/recipe-images/tomatocheesepasta.webp","by":"Farefully","source":"/app/recipe-images/tomatocheesepasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato & cheese pasta. Presentation may differ."},
  beanpotatobake:{"src":"/app/recipe-images/beanpotatobake.webp","by":"Farefully","source":"/app/recipe-images/beanpotatobake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Bean & potato bake. Presentation may differ."},
  broccolipasta:{"src":"/app/recipe-images/broccolipasta.webp","by":"Farefully","source":"/app/recipe-images/broccolipasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Broccoli cheese pasta. Presentation may differ."},
  chickenhotpot:{"src":"/app/recipe-images/chickenhotpot.webp","by":"Farefully","source":"/app/recipe-images/chickenhotpot.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & potato hotpot. Presentation may differ."},
  chickenmushroom:{"src":"/app/recipe-images/chickenmushroom.webp","by":"Farefully","source":"/app/recipe-images/chickenmushroom.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & mushroom pasta. Presentation may differ."},
  chickentomatobake:{"src":"/app/recipe-images/chickentomatobake.webp","by":"Farefully","source":"/app/recipe-images/chickentomatobake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken tomato rice bake. Presentation may differ."},
  chickensweetcornpasta:{"src":"/app/recipe-images/chickensweetcornpasta.webp","by":"Farefully","source":"/app/recipe-images/chickensweetcornpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & sweetcorn pasta. Presentation may differ."},
  chickenbroccoli:{"src":"/app/recipe-images/chickenbroccoli.webp","by":"Farefully","source":"/app/recipe-images/chickenbroccoli.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & broccoli cheese bake. Presentation may differ."},
  chickenbeanwraps:{"src":"/app/recipe-images/chickenbeanwraps.webp","by":"Farefully","source":"/app/recipe-images/chickenbeanwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & bean wraps. Presentation may differ."},
  beefstewmash:{"src":"/app/recipe-images/beefstewmash.webp","by":"Farefully","source":"/app/recipe-images/beefstewmash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef stew & mash. Presentation may differ."},
  beeflasagne2:{"src":"/app/recipe-images/beeflasagne2.webp","by":"Farefully","source":"/app/recipe-images/beeflasagne2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Family beef lasagne. Presentation may differ."},
  meatloafmash:{"src":"/app/recipe-images/meatloafmash.webp","by":"Farefully","source":"/app/recipe-images/meatloafmash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Meatloaf, mash & peas. Presentation may differ."},
  steakwedges:{"src":"/app/recipe-images/steakwedges.webp","by":"Farefully","source":"/app/recipe-images/steakwedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef steak & homemade wedges. Presentation may differ."},
  codchipspeas2:{"src":"/app/recipe-images/codchipspeas2.webp","by":"Farefully","source":"/app/recipe-images/codchipspeas2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cod, homemade chips & peas. Presentation may differ."},
  salmonwedgesbeans:{"src":"/app/recipe-images/salmonwedgesbeans.webp","by":"Farefully","source":"/app/recipe-images/salmonwedgesbeans.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Salmon, wedges & green beans. Presentation may differ."},
  cauliflowercheeseroast:{"src":"/app/recipe-images/cauliflowercheeseroast.webp","by":"Farefully","source":"/app/recipe-images/cauliflowercheeseroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cauliflower cheese & roast potatoes. Presentation may differ."},
  lentildhal2:{"src":"/app/recipe-images/lentildhal2.webp","by":"Farefully","source":"/app/recipe-images/lentildhal2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Red lentil dhal & rice. Presentation may differ."},
  vegbeanminestrone:{"src":"/app/recipe-images/vegbeanminestrone.webp","by":"Farefully","source":"/app/recipe-images/vegbeanminestrone.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable & bean minestrone. Presentation may differ."},
  tofuteriyakirice:{"src":"/app/recipe-images/tofuteriyakirice.webp","by":"Farefully","source":"/app/recipe-images/tofuteriyakirice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tofu teriyaki rice bowls. Presentation may differ."},
  tofuvegnoodles:{"src":"/app/recipe-images/tofuvegnoodles.webp","by":"Farefully","source":"/app/recipe-images/tofuvegnoodles.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tofu vegetable noodles. Presentation may differ."},
  tofuncurry:{"src":"/app/recipe-images/tofuncurry.webp","by":"Farefully","source":"/app/recipe-images/tofuncurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tofu & spinach curry. Presentation may differ."},
  falafelbowls:{"src":"/app/recipe-images/falafelbowls.webp","by":"Farefully","source":"/app/recipe-images/falafelbowls.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Falafel rice bowls. Presentation may differ."},
  falafelwraps:{"src":"/app/recipe-images/falafelwraps.webp","by":"Farefully","source":"/app/recipe-images/falafelwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Falafel & hummus wraps. Presentation may differ."},
  blackbeantacos:{"src":"/app/recipe-images/blackbeantacos.webp","by":"Farefully","source":"/app/recipe-images/blackbeantacos.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Black bean tacos. Presentation may differ."},
  blackbeanrice:{"src":"/app/recipe-images/blackbeanrice.webp","by":"Farefully","source":"/app/recipe-images/blackbeanrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Black bean rice bowls. Presentation may differ."},
  lentilshepherd:{"src":"/app/recipe-images/lentilshepherd.webp","by":"Farefully","source":"/app/recipe-images/lentilshepherd.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lentil shepherd's pie. Presentation may differ."},
  halloumibowls:{"src":"/app/recipe-images/halloumibowls.webp","by":"Farefully","source":"/app/recipe-images/halloumibowls.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Halloumi & chickpea bowls. Presentation may differ."},
  chickenmushroomrice:{"src":"/app/recipe-images/chickenmushroomrice.webp","by":"Farefully","source":"/app/recipe-images/chickenmushroomrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken mushroom rice. Presentation may differ."},
  chickenpea_pasta:{"src":"/app/recipe-images/chickenpea_pasta.webp","by":"Farefully","source":"/app/recipe-images/chickenpea_pasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & pea pasta. Presentation may differ."},
  chickencouscous2:{"src":"/app/recipe-images/chickencouscous2.webp","by":"Farefully","source":"/app/recipe-images/chickencouscous2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato chicken couscous. Presentation may differ."},
  chickenpizzawraps:{"src":"/app/recipe-images/chickenpizzawraps.webp","by":"Farefully","source":"/app/recipe-images/chickenpizzawraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken pizza wraps. Presentation may differ."},
  chickennuggetstyle:{"src":"/app/recipe-images/chickennuggetstyle.webp","by":"Farefully","source":"/app/recipe-images/chickennuggetstyle.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Homemade chicken bites & wedges. Presentation may differ."},
  chickenbbqrice:{"src":"/app/recipe-images/chickenbbqrice.webp","by":"Farefully","source":"/app/recipe-images/chickenbbqrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of BBQ chicken rice bowls. Presentation may differ."},
  chickencheesewrap:{"src":"/app/recipe-images/chickencheesewrap.webp","by":"Farefully","source":"/app/recipe-images/chickencheesewrap.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy chicken wraps. Presentation may differ."},
  chickenvegsoup:{"src":"/app/recipe-images/chickenvegsoup.webp","by":"Farefully","source":"/app/recipe-images/chickenvegsoup.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & vegetable soup with bread. Presentation may differ."},
  chickenpotatocurry:{"src":"/app/recipe-images/chickenpotatocurry.webp","by":"Farefully","source":"/app/recipe-images/chickenpotatocurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & potato curry. Presentation may differ."},
  chickenham_bake:{"src":"/app/recipe-images/chickenham_bake.webp","by":"Farefully","source":"/app/recipe-images/chickenham_bake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & ham pasta bake. Presentation may differ."},
  beefcottagepots:{"src":"/app/recipe-images/beefcottagepots.webp","by":"Farefully","source":"/app/recipe-images/beefcottagepots.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy cottage potato bake. Presentation may differ."},
  beefrice:{"src":"/app/recipe-images/beefrice.webp","by":"Farefully","source":"/app/recipe-images/beefrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & vegetable rice. Presentation may differ."},
  beefwrapbake:{"src":"/app/recipe-images/beefwrapbake.webp","by":"Farefully","source":"/app/recipe-images/beefwrapbake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy beef wrap bake. Presentation may differ."},
  beefmushroompasta:{"src":"/app/recipe-images/beefmushroompasta.webp","by":"Farefully","source":"/app/recipe-images/beefmushroompasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & mushroom pasta. Presentation may differ."},
  beeftomatorice:{"src":"/app/recipe-images/beeftomatorice.webp","by":"Farefully","source":"/app/recipe-images/beeftomatorice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato beef rice. Presentation may differ."},
  beefcheesypasta:{"src":"/app/recipe-images/beefcheesypasta.webp","by":"Farefully","source":"/app/recipe-images/beefcheesypasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy beef pasta. Presentation may differ."},
  beefpotatoonepan:{"src":"/app/recipe-images/beefpotatoonepan.webp","by":"Farefully","source":"/app/recipe-images/beefpotatoonepan.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of One-pan beef & potatoes. Presentation may differ."},
  beefquesadilla:{"src":"/app/recipe-images/beefquesadilla.webp","by":"Farefully","source":"/app/recipe-images/beefquesadilla.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & cheese quesadillas. Presentation may differ."},
  beefmeatballrice:{"src":"/app/recipe-images/beefmeatballrice.webp","by":"Farefully","source":"/app/recipe-images/beefmeatballrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef meatballs & tomato rice. Presentation may differ."},
  sausagebeanpasta:{"src":"/app/recipe-images/sausagebeanpasta.webp","by":"Farefully","source":"/app/recipe-images/sausagebeanpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage & bean pasta. Presentation may differ."},
  sausagecheesybake:{"src":"/app/recipe-images/sausagecheesybake.webp","by":"Farefully","source":"/app/recipe-images/sausagecheesybake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy sausage pasta bake. Presentation may differ."},
  sausagecurry:{"src":"/app/recipe-images/sausagecurry.webp","by":"Farefully","source":"/app/recipe-images/sausagecurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage curry & rice. Presentation may differ."},
  sausagenoodles:{"src":"/app/recipe-images/sausagenoodles.webp","by":"Farefully","source":"/app/recipe-images/sausagenoodles.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage noodles. Presentation may differ."},
  sausagewraps:{"src":"/app/recipe-images/sausagewraps.webp","by":"Farefully","source":"/app/recipe-images/sausagewraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage & cheese wraps. Presentation may differ."},
  sausagepotatohash:{"src":"/app/recipe-images/sausagepotatohash.webp","by":"Farefully","source":"/app/recipe-images/sausagepotatohash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage potato hash. Presentation may differ."},
  porkfriedrice:{"src":"/app/recipe-images/porkfriedrice.webp","by":"Farefully","source":"/app/recipe-images/porkfriedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork egg fried rice. Presentation may differ."},
  porkpasta:{"src":"/app/recipe-images/porkpasta.webp","by":"Farefully","source":"/app/recipe-images/porkpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork tomato pasta. Presentation may differ."},
  porkrice:{"src":"/app/recipe-images/porkrice.webp","by":"Farefully","source":"/app/recipe-images/porkrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork & vegetable rice. Presentation may differ."},
  porkbeanwrap:{"src":"/app/recipe-images/porkbeanwrap.webp","by":"Farefully","source":"/app/recipe-images/porkbeanwrap.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork & bean wraps. Presentation may differ."},
  baconpeapasta:{"src":"/app/recipe-images/baconpeapasta.webp","by":"Farefully","source":"/app/recipe-images/baconpeapasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Bacon & pea pasta. Presentation may differ."},
  baconcheeserice:{"src":"/app/recipe-images/baconcheeserice.webp","by":"Farefully","source":"/app/recipe-images/baconcheeserice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Bacon, cheese & vegetable rice. Presentation may differ."},
  hamfriedrice:{"src":"/app/recipe-images/hamfriedrice.webp","by":"Farefully","source":"/app/recipe-images/hamfriedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Ham egg fried rice. Presentation may differ."},
  tunapasta2:{"src":"/app/recipe-images/tunapasta2.webp","by":"Farefully","source":"/app/recipe-images/tunapasta2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Creamy tuna pasta. Presentation may differ."},
  tunatomatopasta:{"src":"/app/recipe-images/tunatomatopasta.webp","by":"Farefully","source":"/app/recipe-images/tunatomatopasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tuna tomato pasta. Presentation may differ."},
  tunarice:{"src":"/app/recipe-images/tunarice.webp","by":"Farefully","source":"/app/recipe-images/tunarice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tuna & sweetcorn rice. Presentation may differ."},
  fishwedges:{"src":"/app/recipe-images/fishwedges.webp","by":"Farefully","source":"/app/recipe-images/fishwedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Breaded fish & wedges. Presentation may differ."},
  salmonpasta:{"src":"/app/recipe-images/salmonpasta.webp","by":"Farefully","source":"/app/recipe-images/salmonpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Salmon & pea pasta. Presentation may differ."},
  salmontomato:{"src":"/app/recipe-images/salmontomato.webp","by":"Farefully","source":"/app/recipe-images/salmontomato.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato salmon pasta. Presentation may differ."},
  tunawraps:{"src":"/app/recipe-images/tunawraps.webp","by":"Farefully","source":"/app/recipe-images/tunawraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tuna sweetcorn wraps. Presentation may differ."},
  fishfingerbuns:{"src":"/app/recipe-images/fishfingerbuns.webp","by":"Farefully","source":"/app/recipe-images/fishfingerbuns.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Fish finger sandwiches & wedges. Presentation may differ."},
  fishpasta:{"src":"/app/recipe-images/fishpasta.webp","by":"Farefully","source":"/app/recipe-images/fishpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of White fish tomato pasta. Presentation may differ."},
  tunaquesadilla:{"src":"/app/recipe-images/tunaquesadilla.webp","by":"Farefully","source":"/app/recipe-images/tunaquesadilla.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tuna & cheese quesadillas. Presentation may differ."},
  salmonfriedrice:{"src":"/app/recipe-images/salmonfriedrice.webp","by":"Farefully","source":"/app/recipe-images/salmonfriedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Salmon egg fried rice. Presentation may differ."},
  lentilcurry:{"src":"/app/recipe-images/lentilcurry.webp","by":"Farefully","source":"/app/recipe-images/lentilcurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Red lentil curry. Presentation may differ."},
  beanrice:{"src":"/app/recipe-images/beanrice.webp","by":"Farefully","source":"/app/recipe-images/beanrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato bean rice. Presentation may differ."},
  chickpearice:{"src":"/app/recipe-images/chickpearice.webp","by":"Farefully","source":"/app/recipe-images/chickpearice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chickpea tomato rice. Presentation may differ."},
  beefnoodles:{"src":"/app/recipe-images/beefnoodles.webp","by":"Farefully","source":"/app/recipe-images/beefnoodles.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef noodle stir-fry. Presentation may differ."},
  beefbeanrice:{"src":"/app/recipe-images/beefbeanrice.webp","by":"Farefully","source":"/app/recipe-images/beefbeanrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & bean rice bowls. Presentation may differ."},
  lentilpasta:{"src":"/app/recipe-images/lentilpasta.webp","by":"Farefully","source":"/app/recipe-images/lentilpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato lentil pasta. Presentation may differ."},
  cheesebeanquesadilla:{"src":"/app/recipe-images/cheesebeanquesadilla.webp","by":"Farefully","source":"/app/recipe-images/cheesebeanquesadilla.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Bean & cheese quesadillas. Presentation may differ."},
  chickpeawraps:{"src":"/app/recipe-images/chickpeawraps.webp","by":"Farefully","source":"/app/recipe-images/chickpeawraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chickpea salad wraps. Presentation may differ."},
  vegtraybake:{"src":"/app/recipe-images/vegtraybake.webp","by":"Farefully","source":"/app/recipe-images/vegtraybake.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable traybake with couscous. Presentation may differ."},
  mushroompasta:{"src":"/app/recipe-images/mushroompasta.webp","by":"Farefully","source":"/app/recipe-images/mushroompasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Creamy mushroom pasta. Presentation may differ."},
  mushroomrice:{"src":"/app/recipe-images/mushroomrice.webp","by":"Farefully","source":"/app/recipe-images/mushroomrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Mushroom & pea rice. Presentation may differ."},
  broccolirice:{"src":"/app/recipe-images/broccolirice.webp","by":"Farefully","source":"/app/recipe-images/broccolirice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy broccoli rice. Presentation may differ."},
  vegcouscous:{"src":"/app/recipe-images/vegcouscous.webp","by":"Farefully","source":"/app/recipe-images/vegcouscous.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable couscous. Presentation may differ."},
  beanpasta:{"src":"/app/recipe-images/beanpasta.webp","by":"Farefully","source":"/app/recipe-images/beanpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy bean pasta. Presentation may differ."},
  spinachpasta:{"src":"/app/recipe-images/spinachpasta.webp","by":"Farefully","source":"/app/recipe-images/spinachpasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Spinach cream cheese pasta. Presentation may differ."},
  tomatorice:{"src":"/app/recipe-images/tomatorice.webp","by":"Farefully","source":"/app/recipe-images/tomatorice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato vegetable rice. Presentation may differ."},
  eggjacket:{"src":"/app/recipe-images/eggjacket.webp","by":"Farefully","source":"/app/recipe-images/eggjacket.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Egg mayo jacket potatoes. Presentation may differ."},
  cheesepotatopie:{"src":"/app/recipe-images/cheesepotatopie.webp","by":"Farefully","source":"/app/recipe-images/cheesepotatopie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheese & potato pie. Presentation may differ."},
  vegpizza:{"src":"/app/recipe-images/vegpizza.webp","by":"Farefully","source":"/app/recipe-images/vegpizza.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable tortilla pizzas. Presentation may differ."},
  beanwedges:{"src":"/app/recipe-images/beanwedges.webp","by":"Farefully","source":"/app/recipe-images/beanwedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cheesy beans & wedges. Presentation may differ."},
  lentilpie:{"src":"/app/recipe-images/lentilpie.webp","by":"Farefully","source":"/app/recipe-images/lentilpie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lentil cottage pie. Presentation may differ."},
  chickpeapasta:{"src":"/app/recipe-images/chickpeapasta.webp","by":"Farefully","source":"/app/recipe-images/chickpeapasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chickpea tomato pasta. Presentation may differ."},
  roastgammon2:{"src":"/app/recipe-images/roastgammon2.webp","by":"Farefully","source":"/app/recipe-images/roastgammon2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Gammon, mash & vegetables. Presentation may differ."},
  chickenroasttray:{"src":"/app/recipe-images/chickenroasttray.webp","by":"Farefully","source":"/app/recipe-images/chickenroasttray.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Easy chicken roast tray. Presentation may differ."},
  sausageroast:{"src":"/app/recipe-images/sausageroast.webp","by":"Farefully","source":"/app/recipe-images/sausageroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage roast dinner. Presentation may differ."},
  chickenpie2:{"src":"/app/recipe-images/chickenpie2.webp","by":"Farefully","source":"/app/recipe-images/chickenpie2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & vegetable mash pie. Presentation may differ."},
  beefpotpie:{"src":"/app/recipe-images/beefpotpie.webp","by":"Farefully","source":"/app/recipe-images/beefpotpie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & vegetable pastry pie. Presentation may differ."},
  sausagepie:{"src":"/app/recipe-images/sausagepie.webp","by":"Farefully","source":"/app/recipe-images/sausagepie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage & bean pie. Presentation may differ."},
  roastfish:{"src":"/app/recipe-images/roastfish.webp","by":"Farefully","source":"/app/recipe-images/roastfish.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Roast-style fish dinner. Presentation may differ."},
  vegroast:{"src":"/app/recipe-images/vegroast.webp","by":"Farefully","source":"/app/recipe-images/vegroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable roast with cheesy potatoes. Presentation may differ."},
  hamcheesepie:{"src":"/app/recipe-images/hamcheesepie.webp","by":"Farefully","source":"/app/recipe-images/hamcheesepie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Ham & cheese potato pie. Presentation may differ."},
  tempehrice:{"src":"/app/recipe-images/tempehrice.webp","by":"Farefully","source":"/app/recipe-images/tempehrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tempeh vegetable rice bowls. Presentation may differ."},
  tempehwraps:{"src":"/app/recipe-images/tempehwraps.webp","by":"Farefully","source":"/app/recipe-images/tempehwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tempeh salad wraps. Presentation may differ."},
  puytray:{"src":"/app/recipe-images/puytray.webp","by":"Farefully","source":"/app/recipe-images/puytray.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Puy lentil roast vegetable bowls. Presentation may differ."},
  cannellinipasta:{"src":"/app/recipe-images/cannellinipasta.webp","by":"Farefully","source":"/app/recipe-images/cannellinipasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Cannellini tomato pasta. Presentation may differ."},
  butterbeancurry:{"src":"/app/recipe-images/butterbeancurry.webp","by":"Farefully","source":"/app/recipe-images/butterbeancurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Butter bean curry. Presentation may differ."},
  edamamefriedrice:{"src":"/app/recipe-images/edamamefriedrice.webp","by":"Farefully","source":"/app/recipe-images/edamamefriedrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Edamame vegetable fried rice. Presentation may differ."},
  halloumiwraps:{"src":"/app/recipe-images/halloumiwraps.webp","by":"Farefully","source":"/app/recipe-images/halloumiwraps.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Halloumi salad wraps. Presentation may differ."},
  eggbeanrice:{"src":"/app/recipe-images/eggbeanrice.webp","by":"Farefully","source":"/app/recipe-images/eggbeanrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Egg & bean rice bowls. Presentation may differ."},
  tofupeanutrice:{"src":"/app/recipe-images/tofupeanutrice.webp","by":"Farefully","source":"/app/recipe-images/tofupeanutrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Peanut tofu rice bowls. Presentation may differ."},
  chickenkorma2:{"src":"/app/recipe-images/chickenkorma2.webp","by":"Farefully","source":"/app/recipe-images/chickenkorma2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken korma & rice. Presentation may differ."},
  chickentikkabowls:{"src":"/app/recipe-images/chickentikkabowls.webp","by":"Farefully","source":"/app/recipe-images/chickentikkabowls.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken tikka rice bowls. Presentation may differ."},
  chickenlemonrice:{"src":"/app/recipe-images/chickenlemonrice.webp","by":"Farefully","source":"/app/recipe-images/chickenlemonrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lemon herb chicken & rice. Presentation may differ."},
  chickenwedgescorn:{"src":"/app/recipe-images/chickenwedgescorn.webp","by":"Farefully","source":"/app/recipe-images/chickenwedgescorn.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken, homemade wedges & corn. Presentation may differ."},
  chickenleekmashpie:{"src":"/app/recipe-images/chickenleekmashpie.webp","by":"Farefully","source":"/app/recipe-images/chickenleekmashpie.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & leek mash pie. Presentation may differ."},
  chickenmeatballrice:{"src":"/app/recipe-images/chickenmeatballrice.webp","by":"Farefully","source":"/app/recipe-images/chickenmeatballrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken meatballs & tomato rice. Presentation may differ."},
  chickenpolenta:{"src":"/app/recipe-images/chickenpolenta.webp","by":"Farefully","source":"/app/recipe-images/chickenpolenta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken tomato polenta bowls. Presentation may differ."},
  chickenquinoatray:{"src":"/app/recipe-images/chickenquinoatray.webp","by":"Farefully","source":"/app/recipe-images/chickenquinoatray.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & roast veg quinoa. Presentation may differ."},
  chickencorntacos:{"src":"/app/recipe-images/chickencorntacos.webp","by":"Farefully","source":"/app/recipe-images/chickencorntacos.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken & sweetcorn corn tacos. Presentation may differ."},
  chickengravyMash:{"src":"/app/recipe-images/chickengravyMash.webp","by":"Farefully","source":"/app/recipe-images/chickengravyMash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken, mash & peas. Presentation may differ."},
  beefpolenta:{"src":"/app/recipe-images/beefpolenta.webp","by":"Farefully","source":"/app/recipe-images/beefpolenta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef tomato polenta bowls. Presentation may differ."},
  beeftacobowl:{"src":"/app/recipe-images/beeftacobowl.webp","by":"Farefully","source":"/app/recipe-images/beeftacobowl.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef taco rice bowls. Presentation may differ."},
  beefsweetpotatohash:{"src":"/app/recipe-images/beefsweetpotatohash.webp","by":"Farefully","source":"/app/recipe-images/beefsweetpotatohash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & sweet potato hash. Presentation may differ."},
  porkapplewedges:{"src":"/app/recipe-images/porkapplewedges.webp","by":"Farefully","source":"/app/recipe-images/porkapplewedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork loin, wedges & apple slaw. Presentation may differ."},
  porkpepperrice:{"src":"/app/recipe-images/porkpepperrice.webp","by":"Farefully","source":"/app/recipe-images/porkpepperrice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork & pepper rice skillet. Presentation may differ."},
  bbqporkwedges:{"src":"/app/recipe-images/bbqporkwedges.webp","by":"Farefully","source":"/app/recipe-images/bbqporkwedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of BBQ pork & homemade wedges. Presentation may differ."},
  porkburgerswedges:{"src":"/app/recipe-images/porkburgerswedges.webp","by":"Farefully","source":"/app/recipe-images/porkburgerswedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Homemade pork burgers & wedges. Presentation may differ."},
  sausagechipsbeans2:{"src":"/app/recipe-images/sausagechipsbeans2.webp","by":"Farefully","source":"/app/recipe-images/sausagechipsbeans2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sausage, homemade chips & beans. Presentation may differ."},
  gammonpineapplerice:{"src":"/app/recipe-images/gammonpineapplerice.webp","by":"Farefully","source":"/app/recipe-images/gammonpineapplerice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Gammon & pineapple rice bowls. Presentation may differ."},
  prawntomatorice:{"src":"/app/recipe-images/prawntomatorice.webp","by":"Farefully","source":"/app/recipe-images/prawntomatorice.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Prawn tomato rice. Presentation may differ."},
  mackerelpotatosalad:{"src":"/app/recipe-images/mackerelpotatosalad.webp","by":"Farefully","source":"/app/recipe-images/mackerelpotatosalad.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Mackerel & warm potato salad. Presentation may differ."},
  sardinetomatopasta:{"src":"/app/recipe-images/sardinetomatopasta.webp","by":"Farefully","source":"/app/recipe-images/sardinetomatopasta.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sardine tomato pasta. Presentation may differ."},
  pollockpotatotray:{"src":"/app/recipe-images/pollockpotatotray.webp","by":"Farefully","source":"/app/recipe-images/pollockpotatotray.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pollock, potatoes & green beans tray. Presentation may differ."},
  salmonquinoa:{"src":"/app/recipe-images/salmonquinoa.webp","by":"Farefully","source":"/app/recipe-images/salmonquinoa.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Salmon & roast veg quinoa. Presentation may differ."},
  veggieburgerswedges:{"src":"/app/recipe-images/veggieburgerswedges.webp","by":"Farefully","source":"/app/recipe-images/veggieburgerswedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Veggie burgers & homemade wedges. Presentation may differ."},
  vegansausagemash:{"src":"/app/recipe-images/vegansausagemash.webp","by":"Farefully","source":"/app/recipe-images/vegansausagemash.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegan sausages, mash & peas. Presentation may differ."},
  sweetpotatochickpeacurry2:{"src":"/app/recipe-images/sweetpotatochickpeacurry2.webp","by":"Farefully","source":"/app/recipe-images/sweetpotatochickpeacurry2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Sweet potato & chickpea curry. Presentation may differ."},
  butterbeanpotstew:{"src":"/app/recipe-images/butterbeanpotstew.webp","by":"Farefully","source":"/app/recipe-images/butterbeanpotstew.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Butter bean & potato tomato stew. Presentation may differ."},
  vegfrittatawedges:{"src":"/app/recipe-images/vegfrittatawedges.webp","by":"Farefully","source":"/app/recipe-images/vegfrittatawedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Vegetable frittata & wedges. Presentation may differ."},
  falafelwedges2:{"src":"/app/recipe-images/falafelwedges2.webp","by":"Farefully","source":"/app/recipe-images/falafelwedges2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Falafel, hummus & homemade wedges. Presentation may differ."},
  blackbeanloadedwedges:{"src":"/app/recipe-images/blackbeanloadedwedges.webp","by":"Farefully","source":"/app/recipe-images/blackbeanloadedwedges.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Black bean loaded wedges. Presentation may differ."},
  mushroomstroganoff2:{"src":"/app/recipe-images/mushroomstroganoff2.webp","by":"Farefully","source":"/app/recipe-images/mushroomstroganoff2.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Mushroom stroganoff & rice. Presentation may differ."},
  tofusweetpotatocurry:{"src":"/app/recipe-images/tofusweetpotatocurry.webp","by":"Farefully","source":"/app/recipe-images/tofusweetpotatocurry.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tofu & sweet potato curry. Presentation may differ."},
  chickendrumroast:{"src":"/app/recipe-images/chickendrumroast.webp","by":"Farefully","source":"/app/recipe-images/chickendrumroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Chicken drumstick roast dinner. Presentation may differ."},
  porkchoproast:{"src":"/app/recipe-images/porkchoproast.webp","by":"Farefully","source":"/app/recipe-images/porkchoproast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork chop roast dinner. Presentation may differ."},
  haddocklemonroast:{"src":"/app/recipe-images/haddocklemonroast.webp","by":"Farefully","source":"/app/recipe-images/haddocklemonroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lemon haddock roast dinner. Presentation may differ."},
  rootveglentilroast:{"src":"/app/recipe-images/rootveglentilroast.webp","by":"Farefully","source":"/app/recipe-images/rootveglentilroast.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Root veg & lentil roast. Presentation may differ."},
  lemonchickenricesoup:{"src":"/app/recipe-images/lemonchickenricesoup.webp","by":"Farefully","source":"/app/recipe-images/lemonchickenricesoup.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Lemon chicken & rice soup. Presentation may differ."},
  tomatofishbeanstew:{"src":"/app/recipe-images/tomatofishbeanstew.webp","by":"Farefully","source":"/app/recipe-images/tomatofishbeanstew.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Tomato fish & butter bean stew. Presentation may differ."},
  smokychickpeaskillet:{"src":"/app/recipe-images/smokychickpeaskillet.webp","by":"Farefully","source":"/app/recipe-images/smokychickpeaskillet.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Smoky chickpea & spinach skillet. Presentation may differ."},
  porkapplecasserole:{"src":"/app/recipe-images/porkapplecasserole.webp","by":"Farefully","source":"/app/recipe-images/porkapplecasserole.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Pork & apple casserole. Presentation may differ."},
  creamyricelentils:{"src":"/app/recipe-images/creamyricelentils.webp","by":"Farefully","source":"/app/recipe-images/creamyricelentils.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Creamy mushroom & lentil rice. Presentation may differ."},
  prawnlemoncouscous:{"src":"/app/recipe-images/prawnlemoncouscous.webp","by":"Farefully","source":"/app/recipe-images/prawnlemoncouscous.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Prawn & lemon couscous. Presentation may differ."},
  blackbeansweetjackets:{"src":"/app/recipe-images/blackbeansweetjackets.webp","by":"Farefully","source":"/app/recipe-images/blackbeansweetjackets.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Black bean sweet potato jackets. Presentation may differ."},
  beeflentilstuffedpepper:{"src":"/app/recipe-images/beeflentilstuffedpepper.webp","by":"Farefully","source":"/app/recipe-images/beeflentilstuffedpepper.webp","provider":"Farefully","generated":true,"note":"AI-generated recipe illustration of Beef & lentil stuffed peppers. Presentation may differ."}
});
const PANTRY_META={"eggs":["Eggs","Fridge",6],"milk":["Milk","Fridge",1000],"cheese":["Cheddar","Fridge",250],"ham":["Ham","Fridge",200],"chicken":["Chicken breast","Fridge",500],"beef":["Beef mince","Fridge",500],"sausages":["Sausages","Fridge",8],"bread":["Bread","Bakery",10],"wraps":["Wraps","Bakery",4],"naan":["Naan","Bakery",2],"rice":["Rice","Cupboard",500],"pasta":["Pasta","Cupboard",500],"spaghetti":["Spaghetti","Cupboard",500],"passata":["Passata","Cupboard",500],"beans":["Baked beans","Cupboard",420],"curry":["Curry sauce","Cupboard",250],"gravy":["Gravy","Cupboard",100],"tuna":["Tuna","Cupboard",145],"mayo":["Mayonnaise","Cupboard",250],"salsa":["Salsa","Cupboard",150],"cereal":["Cereal","Breakfast",250],"oats":["Oats","Breakfast",500],"potatoes":["Potatoes","Produce",1000],"onions":["Onions","Produce",500],"carrots":["Carrots","Produce",500],"peppers":["Peppers","Produce",3],"broccoli":["Broccoli","Produce",1],"bananas":["Bananas","Produce",4],"apples":["Apples","Produce",4],"peas":["Frozen peas","Freezer",500],"mixed":["Frozen mixed veg","Freezer",500],"fishfingers":["Fish fingers","Freezer",10],"yoghurts":["Yoghurts","Fridge",3],"popcorn":["Popcorn","Snacks",250],"biscuits":["Biscuits","Snacks",150]};let pantryCategory='All';

const LIVE_DATASET_URL="live-prices.json?v=1207";
const LIVE_CACHE_KEY='farefully_price_feed_cache_v8';
const WEEKLY_OFFERS_URL='weekly-offers.json?v=1205';
const WEEKLY_OFFERS_CACHE_KEY='farefully_weekly_offers_cache_v2';
let LIVE_ROWS=[];
let WEEKLY_OFFER_ROWS=[];
let OFFER_CACHE={key:'',offers:[],byIngredient:new Map()};
const LIVE_RETAILERS=new Set(['Aldi','Asda','Tesco',"Sainsbury's"]);
function normRetailer(v){
  v=String(v||'').toLowerCase();
  if(v.includes('tesco'))return'Tesco';
  if(v.includes('sains'))return"Sainsbury's";
  if(v.includes('asda'))return'Asda';
  if(v.includes('aldi'))return'Aldi';
  if(v.includes('lidl'))return'Lidl';
  if(v.includes('morris'))return'Morrisons';
  if(v.includes('waitrose'))return'Waitrose';
  if(v.includes('ocado'))return'Ocado';
  if(v.includes('iceland'))return'Iceland';
  if(v.includes('marks')||v.includes('m&s'))return'Marks & Spencer';
  return''
}
function liveProductName(row){return String(row?.name||row?.productName||row?.retailerProductName||row?.title||'')}
function liveTimestamp(row){return Date.parse(row?.observedAt||row?.scrapedAt||row?.fetchedAt||row?.updatedAt||'')||0}
function ingredientForLive(row){
  // Specific product descriptions override overly broad retailer tags.
  // Sweet potatoes must never be priced or recommended as ordinary potatoes;
  // orzo is not a drop-in substitute for every pasta recipe.
  const productName=(' '+liveProductName(row)+' ').toLowerCase();
  // Prepared meals and filled pasta cannot stand in for raw/plain ingredients.
  if(/\b(?:girasoli|tortellini|ravioli|cannelloni|lasagn[ae]|stuffed|filled|nduja|ready[ -]?meal|pasta[ -]?bake|macaroni[ -]?cheese)\b/.test(productName))return '';
  if(/\begg[ -]?noodles?\b/.test(productName))return P.eggnoodles?'eggnoodles':'';
  if(/\bsweet[ -]+potatoes?\b/.test(productName))return P.sweetpotatoes?'sweetpotatoes':'';
  if(/\borzo\b/.test(productName))return P.orzo?'orzo':'';
  if(/\bgnocchi\b/.test(productName))return P.gnocchi?'gnocchi':'';
  if(/\bspaghetti\b/.test(productName))return P.spaghetti?'spaghetti':'';
  if(/\bpenne\b/.test(productName))return P.penne?'penne':'';
  if(/\bmacaroni\b/.test(productName))return P.macaroni?'macaroni':'';
  if(row?.canonicalIngredientId&&P[row.canonicalIngredientId])return row.canonicalIngredientId;
  if(row?.ingredientId&&P[row.ingredientId])return row.ingredientId;
  const n=(' '+liveProductName(row)+' ').toLowerCase();
  const skipPotato=/roast potatoes|potato chips|chips|wedges|fries|mash|croquette|hash brown|crisps?/.test(n);
  const tests=[
    ['chicken',/chicken breast/],['chickenthigh',/chicken thigh/],['chickendrum',/chicken drum/],['sausages',/\bsausages?\b/],['beef',/beef mince/],['pork',/pork mince/],['bacon',/\bbacon\b/],['ham',/\bham\b/],['porkchops',/pork chops?/],
    ['salmon',/salmon fillet/],['cod',/\bcod\b/],['haddock',/haddock/],['prawns',/\bprawns?\b/],['tuna',/\btuna\b/],['fishfingers',/fish fingers?/],
    ['eggs',/\beggs?\b/],['cheese',/cheddar/],['milk',/\bmilk\b(?!shake)/],['butter',/\bbutter\b/],['yoghurts',/\byoghurts?\b/],
    ['potatoes',skipPotato?/$a/:/\bpotatoes?\b/],['onions',/\bonions?\b/],['carrots',/\bcarrots?\b/],['broccoli',/\bbroccoli\b/],['peppers',/\bpeppers?\b/],['mushrooms',/\bmushrooms?\b/],['spinach',/\bspinach\b/],['apples',/\bapples?\b/],['bananas',/\bbananas?\b/],['peas',/\bpeas\b/],['sweetcorn',/sweet ?corn/],
    ['beans',/baked beans/],['passata',/\bpassata\b/],['choppedtom',/chopped tomatoes/],['chickpeas',/\bchickpeas\b/],['kidney',/kidney beans/],['lentils',/red lentils/],
    ['spaghetti',/\bspaghetti\b/],['pasta',/\bpasta\b/],['rice',/\brice\b/],['noodles',/\bnoodles?\b/],['bread',/\bbread\b/],['wraps',/\bwraps?\b/],['buns',/burger buns?/],['cereal',/\bcereal\b|corn flakes|wheat biscuits|rice crisp/],['oats',/\boats\b/]
  ];
  for(const[id,re]of tests){if(re.test(n))return id}
  return''
}
function parsePackQuantity(pack,unit,name=''){
  const s=String(pack||'').toLowerCase().replace(/,/g,'').trim();
  const label=String(name||'').toLowerCase().replace(/,/g,'').trim();
  const mUnit=String(unit||'').toLowerCase();
  let m;
  // Count-based ingredients must NOT interpret 328g of packaged eggs as 328 eggs.
  if(mUnit==='each'||mUnit==='slice'){
    const candidates=[
      s.match(/(?:^|\s)(\d+(?:\.\d+)?)\s*(?:pack|pk|eggs?|each|items?|heads?|slices?)\b/),
      s.match(/(?:^|\s)x\s*(\d+(?:\.\d+)?)\b/),
      s.match(/\bpack\s+of\s+(\d+(?:\.\d+)?)\b/),
      label.match(/\bx\s*(\d+(?:\.\d+)?)\b/),
      label.match(/\bpack\s+of\s+(\d+(?:\.\d+)?)\b/),
      label.match(/\b(\d+(?:\.\d+)?)\s*(?:pack|pk|eggs?|slices?)\b/)
    ];
    for(const found of candidates){
      const n=Number(found?.[1]);
      if(Number.isInteger(n)&&n>=1&&n<=100)return n;
    }
    if(/^(?:each|single|one item|one head)$/.test(s))return 1;
    return null;
  }
  if(mUnit==='g'||mUnit==='ml'){
    const allowed=mUnit==='g'?'(kg|g)':'(ml|l)';
    const multi=new RegExp('(\\d+(?:\\.\\d+)?)\\s*x\\s*(\\d+(?:\\.\\d+)?)\\s*'+allowed+'\\b');
    m=s.match(multi);
    if(m){const factor=(m[3]==='kg'||m[3]==='l')?1000:1;return +m[1]*(+m[2])*factor}
    const single=new RegExp('(\\d+(?:\\.\\d+)?)\\s*'+allowed+'\\b');
    m=s.match(single);
    if(m){const factor=(m[2]==='kg'||m[2]==='l')?1000:1;return (+m[1])*factor}
    if(mUnit==='ml'){
      m=s.match(/(\d+(?:\.\d+)?)\s*(?:pints?|pt)\b/);
      if(m)return Math.round(+m[1]*568);
    }
  }
  return null;
}
function numOrNull(v){if(v===null||v===undefined||v==='')return null;const n=Number(v);return Number.isFinite(n)&&n>0?n:null}
function activeLivePrice(row){
  const normal=numOrNull(row.price??row.standardPrice),promo=numOrNull(row.promoPrice??row.salePrice),loyalty=numOrNull(row.loyaltyPrice),activeOffer=offerIsActive(row);
  const choices=[];if(normal)choices.push(normal);if(activeOffer&&promo)choices.push(promo);if(activeOffer&&state.loyaltyPricing&&loyalty)choices.push(loyalty);
  return choices.length?Math.min(...choices):null
}
// Public feed admission requires a reviewed observation, not just a recent timestamp.
function reviewedPriceObservation(row){
 const t=Date.parse(row?.observedAt||''),source=String(row?.sourceUrl||'');
 return row?.verificationStatus==='verified'&&row?.sourceType==='retailer-product'&&/^https:\/\//i.test(source)&&typeof row.evidenceRef==='string'&&row.evidenceRef.trim().length>0&&Number.isFinite(t)&&t<=Date.now()&&Number.isFinite(row.price)&&row.price>0&&!!row.packSize&&!!row.productName;
}
function latestRows(rows){
  const by={};
  for(const r of rows){
    if(!reviewedPriceObservation(r))continue;
    const retailer=normRetailer(r.retailer),id=r.retailerProductId||r.matchKey||r.url||r.productUrl||liveProductName(r);
    if(!retailer||!id)continue;
    const key=retailer+'|'+id,ts=liveTimestamp(r);
    if(!by[key]||liveTimestamp(by[key])<ts)by[key]=r
  }
  return Object.values(by)
}
function liveRowFresh(row,maxDays=7){const t=liveTimestamp(row),age=Date.now()-t;return !!t&&age>=0&&age<=maxDays*24*60*60*1000}
function candidateRows(ingredient,retailer){
  const p=P[ingredient];if(!p)return[];
  return LIVE_ROWS.filter(r=>{
    if(normRetailer(r.retailer)!==retailer||r.inStock===false||r.available===false||ingredientForLive(r)!==ingredient||!liveRowFresh(r))return false;
    const qty=parsePackQuantity(r.packSize,p.u,liveProductName(r)),price=activeLivePrice(r);
    return qty&&Number.isFinite(price)&&price>0
  }).map(r=>({...r,_qty:parsePackQuantity(r.packSize,p.u,liveProductName(r)),_price:activeLivePrice(r)}))
}

function offerIsActive(row){
  const now=Date.now(),from=Date.parse(row.promoValidFrom||row.validFrom||'')||0,to=Date.parse(row.promoValidUntil||row.validUntil||'')||0;
  if(from&&now<from)return false;if(to&&now>to)return false;return true
}
function offerInfo(row){
  if(!row||!offerIsActive(row))return null;
  const standard=numOrNull(row.price??row.standardPrice),promo=numOrNull(row.promoPrice??row.salePrice),loyalty=numOrNull(row.loyaltyPrice);
  const text=String(row.offerText||row.promotionText||'').trim(),loyaltyText=/clubcard|nectar|loyalty/i.test(text+' '+String(row.loyaltyScheme||''));
  if(loyaltyText&&!state.loyaltyPricing)return null;
  let deal=null,type=loyaltyText?'loyalty':'promo',scheme=loyaltyText?String(row.loyaltyScheme||row.loyaltyPromotion||'Loyalty price'):'';
  if(promo&&(!deal||promo<deal)){deal=promo;type='promo'}
  if(state.loyaltyPricing&&loyalty&&(!deal||loyalty<deal)){deal=loyalty;type='loyalty';scheme=String(row.loyaltyScheme||row.loyaltyPromotion||'Loyalty price')}
  let minPacks=1,multiTotal=null;const multi=text.match(/(?:buy\s*)?(\d+)\s*for\s*£\s*(\d+(?:\.\d+)?)/i);if(multi){minPacks=Math.max(1,Number(multi[1]));multiTotal=Number(multi[2]);const per=multiTotal/minPacks;if(Number.isFinite(per)&&per>0&&(!deal||per<deal))deal=per}
  if(!deal&&!text)return null;
  if(standard&&deal&&deal>=standard&&!text)return null;
  return{standard,deal,saving:standard&&deal?Math.max(0,standard-deal):0,type,scheme,text,minPacks,multiTotal}
}
function manualOfferRows(){return Array.isArray(WEEKLY_OFFER_ROWS)?WEEKLY_OFFER_ROWS:[]}
function offerCacheKey(retailer){return [retailer,state.loyaltyPricing?'1':'0',LIVE_ROWS.length,WEEKLY_OFFER_ROWS.length,latestLiveTimestamp()].join('|')}
function weeklyOffers(retailer=selectedRetailer()){
  const key=offerCacheKey(retailer)+'|'+Math.floor(Date.now()/(12*60*60*1000));if(OFFER_CACHE.key===key)return OFFER_CACHE.offers;
  const raw=[...LIVE_ROWS,...manualOfferRows()],out=[];
  for(const row of raw){
    if(normRetailer(row.retailer)!==retailer||row.inStock===false||row.available===false||!liveRowFresh(row))continue;
    const ingredient=ingredientForLive(row),info=offerInfo(row);if(!ingredient||!P[ingredient]||!info)continue;
    const p=P[ingredient],qty=parsePackQuantity(row.packSize||row.packQuantity,p.u,liveProductName(row));
    out.push({row,ingredient,retailer,qty,productName:liveProductName(row)||P[ingredient].n,packSize:String(row.packSize||''),url:row.url||row.productUrl||'',imageUrl:row.imageUrl||'',...info})
  }
  out.sort((a,b)=>(b.saving-a.saving)||((a.deal||999)-(b.deal||999)));
  const dedup=[],seen=new Set();for(const o of out){const k=o.ingredient+'|'+o.productName+'|'+(o.deal||o.text);if(seen.has(k))continue;seen.add(k);dedup.push(o)}
  const byIngredient=new Map();for(const o of dedup){const cur=byIngredient.get(o.ingredient);if(!cur||o.saving>cur.saving||(o.saving===cur.saving&&(o.deal||999)<(cur.deal||999)))byIngredient.set(o.ingredient,o)}
  OFFER_CACHE={key,offers:dedup,byIngredient};return dedup
}
function bestOfferForIngredient(id,retailer=selectedRetailer()){weeklyOffers(retailer);return OFFER_CACHE.byIngredient.get(id)||null}
function recipeOfferInfo(m,retailer=selectedRetailer()){
  if(!state.useWeeklyOffers||!m)return{ids:[],offers:[],bonus:0};weeklyOffers(retailer);
  const ids=Object.keys(effectiveIngredients(m.i||{})),offers=ids.map(id=>OFFER_CACHE.byIngredient.get(id)).filter(Boolean),unique=[];const seen=new Set();for(const o of offers){if(seen.has(o.ingredient))continue;seen.add(o.ingredient);unique.push(o)}
  const bonus=Math.min(14,unique.reduce((s,o)=>s+(o.saving>0?3+Math.min(3,o.saving*2):1),0));return{ids:[...seen],offers:unique,bonus}
}
function offerBadge(m){const x=recipeOfferInfo(m);return x.offers.length?`<span class="mealoffer">💷 ${x.offers.length} weekly offer${x.offers.length===1?'':'s'}</span>`:''}
function planOfferSummary(retailer=selectedRetailer()){
  const need=state.need||{},matched=[];let saving=0;
  for(const[id,q0]of Object.entries(need)){
    const have=state.pantry[id]||0,buy=Math.max(0,q0-have);if(buy<=0)continue;const o=bestOfferForIngredient(id,retailer);if(!o)continue;
    let lineSaving=0;if(o.saving>0&&o.qty){const packs=Math.ceil(buy/o.qty);if(o.minPacks>1&&o.multiTotal&&o.standard){const groups=Math.floor(packs/o.minPacks);lineSaving=groups*Math.max(0,o.standard*o.minPacks-o.multiTotal)}else lineSaving=packs*o.saving;saving+=lineSaving}
    matched.push({...o,lineSaving,buy})
  }
  matched.sort((a,b)=>(b.lineSaving-a.lineSaving)||(b.saving-a.saving));return{retailer,matched,saving:+saving.toFixed(2),all:weeklyOffers(retailer)}
}
function offerDisplayProduct(o){const named=normRetailer(o?.productName);return named&&named!==o?.retailer?(P[o.ingredient]?.n||o.productName):o.productName}
function renderWeeklyOffers(){
  const home=document.getElementById('weeklyOffersHome'),basket=document.getElementById('weeklyOffersBasket');if(!home&&!basket)return;
  const retailer=selectedRetailer();
  if(!state.useWeeklyOffers){const off='<div class="weeklysavehead"><h3>Weekly offers are off</h3><span class="offerretailer">'+esc(retailer)+'</span></div><div class="offerempty">Turn them on in Household settings if you want current promotions to influence new meal plans.</div>';if(home)home.innerHTML=off;if(basket)basket.innerHTML='<h2>Weekly offer savings</h2>'+off;return}
  const s=planOfferSummary(retailer),sourceReady=LIVE_ROWS.length||WEEKLY_OFFER_ROWS.length;
  if(!sourceReady){const wait='<div class="weeklysavehead"><h3>Checking this week’s offers</h3><span class="offerretailer">'+esc(retailer)+'</span></div><div class="offerempty">Farefully is loading the cached supermarket feed. Your current plan stays unchanged until verified offer data is available.</div>';if(home)home.innerHTML=wait;if(basket)basket.innerHTML='<h2>Weekly offer savings</h2>'+wait;return}
  if(!s.matched.length){const none=`<div class="weeklysavehead"><h3>No verified matches yet</h3><span class="offerretailer">${esc(retailer)}</span></div><div class="offerempty">No current promo or loyalty-price rows match ingredients in this plan. Farefully will not invent a saving. ${s.all.length?`${s.all.length} verified offer${s.all.length===1?' is':'s are'} available elsewhere in the current feed.`:'The current feed contains no verified offer rows for this retailer.'}</div><div class="offersactions">${s.all.length?'<button class="soft" data-ff-action="rebuild-offers">Plan around offers</button>':''}<button class="soft" data-ff-action="refresh-offers">Refresh offers</button></div>`;if(home)home.innerHTML=none;if(basket)basket.innerHTML='<h2>Weekly offer savings</h2>'+none;return}
  const rows=s.matched.slice(0,4).map(o=>`<div class="offerrow"><div><div class="offername">${esc(P[o.ingredient]?.n||o.productName)}</div><div class="offermeta">${esc(offerDisplayProduct(o))}${o.packSize?' · '+esc(o.packSize):''}</div>${o.text?`<div class="dealbadge ${o.type==='loyalty'?'loyaldeal':''}">${esc(o.text)}</div>`:o.type==='loyalty'?`<div class="dealbadge loyaldeal">${esc(o.scheme||'Loyalty price')}</div>`:'<div class="dealbadge">Weekly offer</div>'}</div><div class="offerprice">${o.deal?money(o.deal):'Offer'}${o.standard&&o.deal&&o.standard>o.deal?`<div class="wasprice">${money(o.standard)}</div>`:''}${o.lineSaving>0?`<div class="offermeta">plan save ~${money(o.lineSaving)}</div>`:''}</div></div>`).join('');
  const heading=s.saving>0?`Potential saving ${money(s.saving)}`:`${s.matched.length} matched offer${s.matched.length===1?'':'s'}`;
  const body=`<div class="weeklysavehead"><div><h3>Matched to your plan</h3><div class="offersummary">${heading}</div></div><span class="offerretailer">${esc(retailer)}</span></div><div class="offerlist">${rows}</div><div class="offerconfidence">Verified feed promotions only. Savings are estimates based on the packs Farefully can match, and the supermarket’s checkout price remains the final price.</div><div class="offersactions"><button class="soft" data-ff-action="rebuild-offers">Plan around offers</button><button class="soft" data-ff-action="refresh-offers">Refresh</button></div>`;
  if(home)home.innerHTML=body;if(basket)basket.innerHTML='<h2>Weekly offer savings</h2>'+body
}
function rebuildAroundOffers(){const available=weeklyOffers(selectedRetailer());if(!available.length){showToast('No verified weekly offers are available for this shop yet');return}if(!state.useWeeklyOffers)state.useWeeklyOffers=true;build();render();go('plan');showToast('Fresh plan built with verified weekly offers in the mix')}
async function refreshWeeklyOfferFile(force=false){
  try{
    if(!force){const cached=JSON.parse(localStorage.getItem(WEEKLY_OFFERS_CACHE_KEY)||'null');if(cached&&Array.isArray(cached.rows)&&Date.now()-cached.savedAt<12*60*60*1000){WEEKLY_OFFER_ROWS=latestRows(cached.rows);OFFER_CACHE.key='';return}}
    const res=await fetch(WEEKLY_OFFERS_URL,{cache:'no-store'});if(!res.ok)throw new Error('weekly offer file '+res.status);const data=await res.json(),rows=Array.isArray(data)?data:(Array.isArray(data.offers)?data.offers:[]);WEEKLY_OFFER_ROWS=latestRows(rows);localStorage.setItem(WEEKLY_OFFERS_CACHE_KEY,JSON.stringify({savedAt:Date.now(),rows:WEEKLY_OFFER_ROWS}));OFFER_CACHE.key=''
  }catch(e){try{const cached=JSON.parse(localStorage.getItem(WEEKLY_OFFERS_CACHE_KEY)||'null');if(cached?.rows?.length)WEEKLY_OFFER_ROWS=latestRows(cached.rows)}catch(_){}}
}
async function refreshOfferData(force=false){await Promise.all([refreshWeeklyOfferFile(force),refreshLivePrices(force)]);OFFER_CACHE.key='';render();showToast('Offer data checked')}
function loadCachedOfferData(){
  try{const cached=JSON.parse(localStorage.getItem(LIVE_CACHE_KEY)||'null');if(cached?.rows?.length)LIVE_ROWS=latestRows(cached.rows)}catch(_){}
  try{const cached=JSON.parse(localStorage.getItem(WEEKLY_OFFERS_CACHE_KEY)||'null');if(cached?.rows?.length)WEEKLY_OFFER_ROWS=latestRows(cached.rows)}catch(_){}
  OFFER_CACHE.key=''
}

function bestPackQuote(ingredient,required,retailer){
  const rows=candidateRows(ingredient,retailer).sort((a,b)=>(a._price/a._qty)-(b._price/b._qty)).slice(0,8);
  if(!rows.length)return null;
  let best=null;
  for(const r of rows){
    const packs=Math.ceil(required/r._qty),cost=packs*r._price,waste=packs*r._qty-required;
    if(!best||cost<best.cost-.001||(Math.abs(cost-best.cost)<.001&&waste<best.waste))best={cost,packs,waste,items:[{row:r,packs}]}
  }
  for(let a=0;a<rows.length;a++)for(let b=a+1;b<rows.length;b++){
    const A=rows[a],B=rows[b],maxA=Math.min(12,Math.ceil(required/A._qty)+1);
    for(let na=0;na<=maxA;na++){
      const left=Math.max(0,required-na*A._qty),nb=Math.ceil(left/B._qty),got=na*A._qty+nb*B._qty,cost=na*A._price+nb*B._price,waste=got-required;
      if((na||nb)&&got>=required&&(!best||cost<best.cost-.001||(Math.abs(cost-best.cost)<.001&&waste<best.waste))){
        const items=[];if(na)items.push({row:A,packs:na});if(nb)items.push({row:B,packs:nb});best={cost,waste,items}
      }
    }
  }
  if(best){best.cost=+best.cost.toFixed(2);best.ingredient=ingredient;best.retailer=retailer}
  return best
}
function hybridQuote(retailer,need=state.need||{},pantry=state.pantry||{}){
  const details=[];let total=0,matched=0,eligible=0,personalCount=0;
  for(const[id,q0]of Object.entries(need)){
    const p=P[id],have=Math.max(0,Number(pantry[id])||0),q=Math.max(0,q0-have);if(!p||!Number.isFinite(q)||q<=0)continue;eligible++;
    const personal=personalPackPrice(id,retailer)!==null;
    const lq=!personal&&LIVE_RETAILERS.has(retailer)?bestPackQuote(id,q,retailer):null;
    if(lq){total+=lq.cost;matched++;details.push({id,live:true,cost:lq.cost,quote:lq})}
    else{const packs=Math.ceil(q/p.pack-1e-10),cost=+(packs*retailerItemPrice(id,retailer)).toFixed(2);total+=cost;if(personal)personalCount++;details.push({id,live:false,personal,cost,packs})}
  }
  return{retailer,total:+total.toFixed(2),matched,eligible,personal:personalCount,modelled:eligible-matched-personalCount,details,liveCapable:LIVE_RETAILERS.has(retailer)}
}
function quoteForRetailer(retailer){return hybridQuote(retailer)}
function latestLiveTimestamp(){let latest=0;for(const r of LIVE_ROWS){const t=liveTimestamp(r);if(t>latest&&t<=Date.now())latest=t}return latest}
async function refreshLivePrices(force=false){
  const status=document.getElementById('liveStatusText');if(status)status.textContent='Loading current product data…';
  try{
    if(!force){
      const cached=JSON.parse(localStorage.getItem(LIVE_CACHE_KEY)||'null');
      if(cached&&Array.isArray(cached.rows)&&Date.now()-cached.savedAt<6*60*60*1000){LIVE_ROWS=latestRows(cached.rows);OFFER_CACHE.key='';render();return}
    }
    const res=await fetch(LIVE_DATASET_URL,{cache:'no-store'});if(!res.ok)throw new Error('price feed '+res.status);
    const rows=await res.json();LIVE_ROWS=latestRows(Array.isArray(rows)?rows:[]);OFFER_CACHE.key='';
    localStorage.setItem(LIVE_CACHE_KEY,JSON.stringify({savedAt:Date.now(),rows:LIVE_ROWS}));render()
  }catch(e){
    try{const cached=JSON.parse(localStorage.getItem(LIVE_CACHE_KEY)||'null');if(cached?.rows?.length){LIVE_ROWS=latestRows(cached.rows);OFFER_CACHE.key=''}}catch(_){}
    render()
  }
}
function renderLiveStatus(){
  const box=document.getElementById('liveStatus'),txt=document.getElementById('liveStatusText');if(!box||!txt)return;
  if(!LIVE_ROWS.length){box.classList.add('off');txt.textContent='No independently checked public product prices are currently available. Farefully uses your entered pack prices where applicable and benchmark estimates elsewhere.';return}
  const ts=latestLiveTimestamp(),age=ts?Date.now()-ts:Infinity,when=ts?new Date(ts).toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'unknown';
  if(age>7*24*60*60*1000){box.classList.add('off');txt.textContent='Verified product snapshot is out of date (last checked '+when+'). Unmatched prices use the benchmark model unless you have entered a personal pack price.';return}
  const fresh=LIVE_ROWS.filter(r=>liveRowFresh(r)&&r.inStock!==false&&r.available!==false&&activeLivePrice(r)>0);const stores=[...new Set(fresh.map(r=>normRetailer(r.retailer)).filter(Boolean))];if(!fresh.length||!stores.length){box.classList.add('off');txt.textContent='No usable fresh public product prices. Household-entered prices and benchmark estimates are used.';return}box.classList.remove('off');txt.textContent=fresh.length+' fresh product records across '+stores.join(', ')+' · newest '+when+' · household-entered prices take precedence; other unmatched items use benchmark estimates; checkout prices can change'
}

const RETAILERS={
  'Aldi':{index:1.0000,loyal:1.0000,bench:true,f:{Meat:.99,Dairy:1.00,Bakery:.98,Cupboard:1.01,Produce:.98,Frozen:.99,Chilled:1.01,Breakfast:1.00,Snacks:1.00}},
  'Lidl':{index:1.0109,loyal:1.0109,bench:true,f:{Meat:1.01,Dairy:.99,Bakery:.96,Cupboard:1.00,Produce:.97,Frozen:1.00,Chilled:1.00,Breakfast:.99,Snacks:1.00}},
  'Asda':{index:1.1622,loyal:1.1622,bench:true,f:{Meat:.98,Dairy:.99,Bakery:1.00,Cupboard:.98,Produce:1.02,Frozen:.98,Chilled:1.00,Breakfast:.99,Snacks:.99}},
  "Sainsbury's":{index:1.2257,loyal:1.1643,bench:true,f:{Meat:1.02,Dairy:1.00,Bakery:1.01,Cupboard:1.00,Produce:1.02,Frozen:1.00,Chilled:1.01,Breakfast:1.00,Snacks:1.01}},
  'Tesco':{index:1.2109,loyal:1.1888,bench:true,f:{Meat:1.00,Dairy:.99,Bakery:1.00,Cupboard:.98,Produce:1.01,Frozen:1.00,Chilled:1.00,Breakfast:.99,Snacks:1.00}},
  'Morrisons':{index:1.2181,loyal:1.2181,bench:true,f:{Meat:1.01,Dairy:1.00,Bakery:.99,Cupboard:1.00,Produce:1.03,Frozen:1.01,Chilled:1.00,Breakfast:1.00,Snacks:1.00}},
  'Iceland':{index:1.1350,loyal:1.1350,bench:false,f:{Meat:.96,Dairy:1.00,Bakery:1.01,Cupboard:1.00,Produce:1.07,Frozen:.82,Chilled:1.01,Breakfast:1.01,Snacks:.98}},
  'Ocado':{index:1.3028,loyal:1.3028,bench:true,f:{Meat:1.01,Dairy:1.01,Bakery:1.00,Cupboard:1.00,Produce:.99,Frozen:1.02,Chilled:1.04,Breakfast:1.01,Snacks:1.01}},
  'Marks & Spencer':{index:1.3150,loyal:1.3150,bench:false,f:{Meat:1.07,Dairy:1.04,Bakery:1.07,Cupboard:1.01,Produce:1.06,Frozen:1.00,Chilled:1.03,Breakfast:1.03,Snacks:1.04}},
  'Waitrose':{index:1.4041,loyal:1.4041,bench:true,f:{Meat:1.05,Dairy:1.03,Bakery:1.04,Cupboard:.99,Produce:1.04,Frozen:1.01,Chilled:1.05,Breakfast:1.01,Snacks:1.02}}
};
function hasFreshRetailerRows(name){
  return LIVE_ROWS.some(row=>{const id=ingredientForLive(row);return normRetailer(row.retailer)===name&&liveRowFresh(row)&&row.available!==false&&row.inStock!==false&&!!P[id]&&parsePackQuantity(row.packSize,P[id].u,liveProductName(row))>0&&activeLivePrice(row)>0;});
}
function selectedRetailer(){
  const s=state.supermarket||'';
  if(RETAILERS[s])return s;
  return RETAILERS[state.autoRetailer]?state.autoRetailer:'Aldi'
}
function chooseAutoRetailer(basket){
  const ranked=Object.keys(RETAILERS).map(name=>{const total=quoteForRetailer(name).total;return{name,total}}).sort((a,b)=>a.total-b.total);
  return ranked[0]?.name||'Aldi'
}
function retailerIndex(name){
  const r=RETAILERS[name]||RETAILERS.Aldi;
  return state.loyaltyPricing?r.loyal:r.index
}
function normalisePersonalPrices(rows){
 const seen=new Set(),out=[];
 for(const x of (Array.isArray(rows)?rows:[])){
  if(!x||!Object.hasOwn(RETAILERS,x.retailer)||!Object.hasOwn(P,x.id)||!Number.isSafeInteger(x.pennies)||x.pennies<1||x.pennies>50000||x.pack!==P[x.id].pack||x.unit!==P[x.id].u||typeof x.date!=='string')continue;
  const ts=Date.parse(x.date),key=x.retailer+'|'+x.id;
  if(!Number.isFinite(ts)||ts>Date.now()||seen.has(key))continue;
  seen.add(key);out.push({retailer:x.retailer,id:x.id,pennies:x.pennies,pack:x.pack,unit:x.unit,date:new Date(ts).toISOString()});
  if(out.length>=300)break;
 }
 return out;
}
function personalPackPrice(id,name){
 const x=(Array.isArray(state?.personalPrices)?state.personalPrices:[]).find(x=>x?.retailer===name&&x.id===id);
 const ts=Date.parse(x?.date||''),age=Date.now()-ts;
 return x&&P[id]&&x.pack===P[id].pack&&x.unit===P[id].u&&Number.isSafeInteger(x.pennies)&&x.pennies>0&&x.pennies<=50000&&age>=0&&age<=30*86400000?x.pennies/100:null;
}
function retailerItemPrice(id,name){
  const personal=personalPackPrice(id,name);if(personal!==null)return personal;
  const p=P[id],r=RETAILERS[name]||RETAILERS.Aldi,idx=retailerIndex(name);
  const catFactor=r.f[p.c]||1;
  const raw=p.p*idx*catFactor;
  return Math.max(.05,Math.round(raw*20)/20)
}
function retailerBasketTotal(name,basket=state.basket){
  let total=0;
  for(const [id,row] of Object.entries(basket||{}))total+=row.packs*retailerItemPrice(id,name);
  return +total.toFixed(2)
}
function retailerRecipeCost(m,name=selectedRetailer()){
  let c=0;const ing=effectiveIngredients(m.i);
  for(const[k,q]of Object.entries(ing)){const p=P[k];if(!p)continue;c+=(q/p.pack)*retailerItemPrice(k,name)}
  return c*pf()
}
function renderRetailerComparison(){
  const el=document.getElementById('retailerComparison');if(!el)return;
  const selected=selectedRetailer(),auto=!RETAILERS[state.supermarket];
  const rows=Object.keys(RETAILERS).map(name=>{const q=quoteForRetailer(name);return{name,total:q.total,r:RETAILERS[name],q}}).sort((a,b)=>a.total-b.total);
  const selectedTotal=(rows.find(x=>x.name===selected)||{}).total||state.total||0;
  el.innerHTML=rows.map((x,i)=>{
    const useLoyal=state.loyaltyPricing&&((x.name==="Sainsbury's"&&x.r.loyal<x.r.index)||(x.name==='Tesco'&&x.r.loyal<x.r.index));
    const saving=selectedTotal-x.total;
    const coverage=x.q.personal+' personal · '+x.q.matched+' recent product matches · '+x.q.modelled+' modelled lines';
    return `<div class="pricerow ${x.name===selected?'selected':''}"><div><div class="pricename">${esc(x.name)}${x.name===selected?(auto?' · lowest model estimate':' · your shop'):''}</div><div class="pricebadges">${i===0?'<span class="minibadge best">Lowest indicative estimate</span>':''}${useLoyal?'<span class="minibadge loyal">Loyalty where matched</span>':''}${x.q.matched>0?'<span class="minibadge best">Recent product matches</span>':!x.r.bench?'<span class="minibadge model">Provisional model</span>':''}</div><div class="coverage">${coverage}</div></div><div class="pricevalue">${money(x.total)}${saving>0.49?`<div class="pricesave">Model difference ${money(saving)}</div>`:''}</div></div>`
  }).join('');renderLiveStatus()
}const store={
  get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},
  set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},
  del:k=>{try{localStorage.removeItem(k)}catch(e){}}
};
let PK='farefully_profiles_1',AK='farefully_active_1';
const LEGACY_PK='tp_profiles_2',LEGACY_AK='tp_active_2';
let CLOUD_STATE_PREFIX='farefully_state_';
function sk(id){return CLOUD_STATE_PREFIX+id}function legacySk(id){return'tp_state_'+id}
function migrateLegacyStorage(){
  if(store.get(PK))return;
  let oldProfiles=[];try{oldProfiles=JSON.parse(store.get(LEGACY_PK)||'[]')}catch(_){oldProfiles=[]}
  if(!Array.isArray(oldProfiles)||!oldProfiles.length)return;
  store.set(PK,JSON.stringify(oldProfiles));
  const oldActive=store.get(LEGACY_AK);if(oldActive)store.set(AK,oldActive);
  oldProfiles.forEach(p=>{const raw=store.get(legacySk(p.id));if(raw&&!store.get(sk(p.id)))store.set(sk(p.id),raw)})
}
migrateLegacyStorage();
let profiles=JSON.parse(store.get(PK)||'[]'),active=store.get(AK),state=null;
function def(){return{
  adults:2,children:3,days:7,budget:200,extrasAllowance:0,personalPrices:[],packedLunchMode:false,cookOnceLink:null,paydayBackup:null,trolley:null,receiptHistory:[],freezerMeals:[],freezerDinner:null,avoid:[],pantry:{},plan:[],basket:{},need:{},total:0,checked:{},
  supermarket:'',autoRetailer:'Aldi',loyaltyPricing:true,useWeeklyOffers:true,taste:{proteins:{},styles:{},ingredients:{}},maxTime:45,vegFrequency:'some',fishFrequency:'some',
  novelty:'balanced',priority:'balance',ratings:{},tasteComplete:false,planGeneration:0,recentPlans:[],
  dietPattern:'omnivore',avoidGroups:[],allergens:[],dietComplete:false,setupComplete:false,customRecipes:[],shoppingExtras:[]
}}function prof(){return profiles.find(x=>x.id===active)}function normalizeState(){
  if(!state||typeof state!=='object'||Array.isArray(state))state=def();
  if(!Array.isArray(state.plan))state.plan=[];
  state.plan=state.plan.filter(id=>typeof id==='string').slice(0,14);
  if(!state.checked||typeof state.checked!=='object'||Array.isArray(state.checked))state.checked={};
  if(!state.pantry||typeof state.pantry!=='object'||Array.isArray(state.pantry))state.pantry={};
  if(!state.basket||typeof state.basket!=='object'||Array.isArray(state.basket))state.basket={};
  if(!state.need||typeof state.need!=='object'||Array.isArray(state.need))state.need={};
  if(!Array.isArray(state.avoid))state.avoid=[];
  if(!Number.isFinite(state.adults)||state.adults<1)state.adults=2;
  if(!Number.isFinite(state.children)||state.children<0)state.children=0;
  if(!state.paydayBackup||![7,14].includes(state.paydayBackup.days)||!Array.isArray(state.paydayBackup.plan)||!Number.isFinite(state.paydayBackup.budget))state.paydayBackup=null;
  if(![7,14].includes(state.days)&&!(state.paydayBackup&&Number.isInteger(state.days)&&state.days>=1&&state.days<=6))state.days=7;
  if(!Number.isFinite(state.budget)||state.budget<0)state.budget=200;
  state.extrasAllowance=normaliseExtrasAllowance(state.extrasAllowance);
  state.personalPrices=normalisePersonalPrices(state.personalPrices);
  state.packedLunchMode=state.packedLunchMode===true;
  if(!state.cookOnceLink||typeof state.cookOnceLink!=='object')state.cookOnceLink=null;
  if(Array.isArray(state.cookOnceLink))state.cookOnceLink=state.cookOnceLink.slice(0,7);
  state.trolley=normaliseTrolley(state.trolley);state.receiptHistory=normaliseReceipts(state.receiptHistory);state.freezerMeals=ffNormalizeFreezer(state.freezerMeals);if(!state.freezerDinner||typeof state.freezerDinner!=='object')state.freezerDinner=null;if(Array.isArray(state.freezerDinner))state.freezerDinner=state.freezerDinner.slice(0,14);
  if(typeof state.setupComplete!=='boolean')state.setupComplete=false;
  if(typeof state.supermarket!=='string')state.supermarket='';
  if(!RETAILERS[state.autoRetailer])state.autoRetailer='Aldi';
  if(!state.taste||typeof state.taste!=='object')state.taste={proteins:{},styles:{},ingredients:{}};
  if(!state.taste.proteins)state.taste.proteins={};
  if(!state.taste.styles)state.taste.styles={};
  if(!state.taste.ingredients)state.taste.ingredients={};
  if(state.taste.ingredients.cheese==null&&state.taste.proteins['Halloumi & cheese']!=null)state.taste.ingredients.cheese=state.taste.proteins['Halloumi & cheese'];
  if(!state.ratings||typeof state.ratings!=='object')state.ratings={};
  if(!state.maxTime)state.maxTime=45;
  if(!state.vegFrequency)state.vegFrequency='some';
  if(!state.fishFrequency)state.fishFrequency='some';
  if(!state.novelty)state.novelty='balanced';
  if(!state.priority)state.priority='balance';
  if(!Number.isFinite(state.planGeneration))state.planGeneration=0;
  if(!Array.isArray(state.recentPlans))state.recentPlans=[];
  state.recentPlans=state.recentPlans.filter(x=>Array.isArray(x)).slice(0,4);
  if(typeof state.tasteComplete!=='boolean')state.tasteComplete=false;
  if(!state.dietPattern)state.dietPattern='omnivore';
  if(!Array.isArray(state.avoidGroups))state.avoidGroups=[];
  if(!Array.isArray(state.allergens))state.allergens=[];
  if(typeof state.dietComplete!=='boolean')state.dietComplete=false;if(typeof state.loyaltyPricing!=='boolean')state.loyaltyPricing=true;if(typeof state.useWeeklyOffers!=='boolean')state.useWeeklyOffers=true;if(!Array.isArray(state.customRecipes))state.customRecipes=[];
  if(!Array.isArray(state.shoppingExtras))state.shoppingExtras=[];
  state.shoppingExtras=state.shoppingExtras.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string').slice(0,60);
}
function load(){
  try{profiles=JSON.parse(store.get(PK)||'[]')}catch(_){profiles=[]}
  if(!Array.isArray(profiles))profiles=[];
  profiles=profiles.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string');
  active=store.get(AK);
  if(!profiles.some(p=>p.id===active)){state=def();return false}
  try{state=JSON.parse(store.get(sk(active)))||def()}catch(e){state=def()}
  normalizeState();
  if(state.setupComplete&&!state.supermarket)state.setupComplete=false;
  return true
}
function save(){if(active){store.set(sk(active),JSON.stringify(state));cloudQueueProfile(active)}}function money(v){return'£'+v.toFixed(2)}function esc(v){return String(v).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]||c))}
const D=[{"id":"curry","n":"Chicken curry","cat":"Chicken","e":"🍛","t":30,"d":"With fluffy rice and naan bread","i":{"chicken":700,"rice":450,"curry":500,"onions":150,"naan":4},"img":IMG.curry},{"id":"sausage","n":"Sausage & mash","cat":"Pork & sausage","e":"🌭","t":25,"d":"With onion gravy and peas","i":{"sausages":10,"potatoes":1800,"peas":400,"gravy":70,"onions":150},"img":IMG.sausage},{"id":"cottage","n":"Cottage pie","cat":"Beef","e":"🥧","t":45,"d":"With carrots and green veg","i":{"beef":600,"potatoes":1800,"onions":200,"carrots":400,"peas":300,"gravy":60},"img":IMG.cottage},{"id":"tacos","n":"Beef tacos","cat":"Beef","e":"🌮","t":20,"d":"With salsa, peppers and cheese","i":{"beef":500,"wraps":10,"cheese":150,"peppers":2,"salsa":200,"lettuce":0.4},"img":IMG.tacos},{"id":"fish","n":"Fish fingers, chips & peas","cat":"Fish","e":"🐟","t":30,"d":"Quick family favourite","i":{"fishfingers":20,"potatoes":1800,"peas":400}},{"id":"pizza","n":"Tortilla pizzas","cat":"Vegetarian","e":"🍕","t":30,"d":"With wedges and melted cheese","i":{"wraps":10,"passata":300,"cheese":250,"peppers":2,"potatoes":1500}},{"id":"roast","n":"Roast chicken dinner","cat":"Roast","e":"🍗","t":70,"d":"With roast potatoes, vegetables and gravy","i":{"whole":1850,"potatoes":2000,"carrots":500,"broccoli":2,"gravy":70}},{"id":"pasta","n":"Chicken pasta bake","cat":"Chicken","e":"🍝","t":40,"d":"Cheesy tomato family bake","i":{"chicken":650,"pasta":500,"passata":500,"cheese":200,"onions":150}},{"id":"rice","n":"Chicken & vegetable rice","cat":"Chicken","e":"🍚","t":30,"d":"Easy one-pan family dinner","i":{"chicken":550,"rice":500,"mixed":600,"onions":150}},{"id":"jacket","n":"Jacket potatoes, beans & cheese","cat":"Vegetarian","e":"🥔","t":45,"d":"Simple, filling and budget-friendly","i":{"potatoes":1800,"beans":840,"cheese":200}},{"id":"bolognese","n":"Spaghetti bolognese","cat":"Beef","e":"🍝","t":35,"d":"A dependable family classic","i":{"beef":500,"spaghetti":500,"passata":500,"onions":200,"carrots":250}},{"id":"meatballs","n":"Beef meatballs & spaghetti","cat":"Beef","e":"🍝","t":40,"d":"Tomato meatballs with pasta","i":{"beef":500,"spaghetti":500,"passata":500,"onions":150,"breadcrumbs":80}},{"id":"beefpastabake","n":"Cheesy beef pasta bake","cat":"Beef","e":"🧀","t":40,"d":"Beef, tomato and bubbling cheese","i":{"beef":500,"pasta":500,"passata":500,"cheese":200,"onions":150}},{"id":"chilli","n":"Mild beef chilli & rice","cat":"Beef","e":"🌶️","t":35,"d":"Family-friendly chilli with rice","i":{"beef":500,"rice":450,"kidney":400,"choppedtom":800,"onions":150,"peppers":2}},{"id":"enchiladas","n":"Beef enchilada bake","cat":"Beef","e":"🌯","t":40,"d":"Cheesy beef wraps baked in tomato sauce","i":{"beef":500,"wraps":8,"passata":500,"cheese":180,"peppers":2,"salsa":150}},{"id":"burgers","n":"Homemade beef burgers","cat":"Beef","e":"🍔","t":30,"d":"With wedges and salad","i":{"beef":600,"buns":6,"potatoes":1600,"lettuce":0.4,"cheese":120}},{"id":"stroganoff","n":"Creamy beef & mushroom rice","cat":"Beef","e":"🍄","t":30,"d":"A mild creamy beef dinner","i":{"beef":500,"rice":450,"mushrooms":300,"onions":150,"creamcheese":200}},{"id":"mincehash","n":"Beef & potato hash","cat":"Beef","e":"🥔","t":35,"d":"Crispy potatoes with savoury mince","i":{"beef":500,"potatoes":1500,"onions":200,"carrots":300,"peas":300}},{"id":"fajitas","n":"Chicken fajitas","cat":"Chicken","e":"🌯","t":25,"d":"Peppers, chicken and warm wraps","i":{"chicken":650,"wraps":10,"peppers":3,"onions":150,"salsa":150,"cheese":120}},{"id":"pestopasta","n":"Chicken pesto pasta","cat":"Chicken","e":"🌿","t":25,"d":"Quick creamy pesto pasta","i":{"chicken":600,"pasta":500,"pesto":190,"peas":250,"cheese":100}},{"id":"tomatochickenpasta","n":"Chicken tomato pasta","cat":"Chicken","e":"🍅","t":30,"d":"Simple tomato chicken pasta","i":{"chicken":600,"pasta":500,"passata":500,"onions":150,"peppers":2}},{"id":"traychicken","n":"Chicken & potato traybake","cat":"Chicken","e":"🍗","t":45,"d":"One-tray chicken and vegetables","i":{"chicken":700,"potatoes":1600,"carrots":500,"peppers":2,"onions":200}},{"id":"chickennoodles","n":"Chicken stir-fry noodles","cat":"Chicken","e":"🍜","t":25,"d":"Chicken, veg and noodles","i":{"chicken":600,"noodles":500,"mixed":500,"soy":80}},{"id":"friedrice","n":"Chicken egg fried rice","cat":"Chicken","e":"🍳","t":25,"d":"Rice, chicken, egg and vegetables","i":{"chicken":500,"rice":450,"eggs":4,"mixed":450,"soy":60}},{"id":"chickenwraps","n":"Chicken salad wraps","cat":"Chicken","e":"🥬","t":20,"d":"Quick chicken, lettuce and cheese wraps","i":{"chicken":600,"wraps":10,"lettuce":0.4,"cheese":120,"mayo":100}},{"id":"chickenbacon","n":"Chicken & bacon pasta","cat":"Chicken","e":"🥓","t":30,"d":"Creamy chicken and bacon pasta","i":{"chicken":500,"bacon":200,"pasta":500,"creamcheese":200,"peas":250}},{"id":"soychicken","n":"Soy chicken rice bowls","cat":"Chicken","e":"🥢","t":25,"d":"Sticky-style chicken with rice and vegetables","i":{"chicken":650,"rice":450,"mixed":500,"soy":100}},{"id":"chickencouscous","n":"Chicken couscous bowls","cat":"Chicken","e":"🥗","t":25,"d":"Chicken, peppers and fluffy couscous","i":{"chicken":600,"couscous":450,"peppers":2,"sweetcorn":250,"stock":1}},{"id":"chickenburgers","n":"Chicken burgers & wedges","cat":"Chicken","e":"🍔","t":30,"d":"Chicken burgers with crispy wedges","i":{"chicken":650,"buns":6,"potatoes":1600,"lettuce":0.4,"mayo":100}},{"id":"bbqchicken","n":"BBQ chicken wraps","cat":"Chicken","e":"🌯","t":25,"d":"Smoky chicken wraps with sweetcorn","i":{"chicken":650,"wraps":10,"bbq":150,"sweetcorn":250,"lettuce":0.4}},{"id":"chickenricebake","n":"Cheesy chicken rice bake","cat":"Chicken","e":"🧀","t":40,"d":"Chicken, rice, vegetables and cheese","i":{"chicken":600,"rice":450,"mixed":450,"cheese":180,"stock":2}},{"id":"chickenpie","n":"Easy chicken pie","cat":"Chicken","e":"🥧","t":50,"d":"Chicken and vegetables under crisp pastry","i":{"chicken":650,"mixed":500,"creamcheese":180,"pastry":375,"stock":1}},{"id":"sausagecass","n":"Sausage casserole","cat":"Pork & sausage","e":"🥘","t":40,"d":"Sausages, beans and vegetables","i":{"sausages":10,"beans":840,"choppedtom":400,"onions":200,"carrots":350}},{"id":"sausagepasta","n":"Sausage tomato pasta","cat":"Pork & sausage","e":"🍝","t":30,"d":"Sausage pieces in tomato pasta","i":{"sausages":8,"pasta":500,"passata":500,"onions":150,"cheese":100}},{"id":"sausagetray","n":"Sausage & vegetable traybake","cat":"Pork & sausage","e":"🥕","t":45,"d":"Sausages, potatoes and roasted veg","i":{"sausages":10,"potatoes":1600,"carrots":450,"peppers":2,"onions":200}},{"id":"toad","n":"Toad in the hole","cat":"Pork & sausage","e":"🍽️","t":45,"d":"Sausages baked in Yorkshire-style batter","i":{"sausages":10,"flour":250,"eggs":4,"milk":500,"peas":400,"gravy":60}},{"id":"sausagefriedrice","n":"Sausage fried rice","cat":"Pork & sausage","e":"🍚","t":25,"d":"Sausage, egg, rice and vegetables","i":{"sausages":8,"rice":450,"eggs":3,"mixed":450,"soy":60}},{"id":"sausagehotpot","n":"Sausage & bean hotpot","cat":"Pork & sausage","e":"🥘","t":45,"d":"Sausage and beans with sliced potato top","i":{"sausages":10,"beans":840,"potatoes":1500,"onions":180,"passata":300}},{"id":"porkmeatballs","n":"Pork meatballs & pasta","cat":"Pork & sausage","e":"🍝","t":35,"d":"Tender pork meatballs in tomato sauce","i":{"pork":500,"pasta":500,"passata":500,"breadcrumbs":80,"onions":150}},{"id":"porktacos","n":"Pork tacos","cat":"Pork & sausage","e":"🌮","t":25,"d":"Pork, peppers and salsa wraps","i":{"pork":500,"wraps":10,"peppers":2,"salsa":200,"lettuce":0.4,"cheese":100}},{"id":"porknoodles","n":"Pork & vegetable noodles","cat":"Pork & sausage","e":"🍜","t":25,"d":"Quick pork noodle stir-fry","i":{"pork":500,"noodles":500,"mixed":500,"soy":80}},{"id":"gammonegg","n":"Gammon, egg & chips","cat":"Pork & sausage","e":"🍳","t":40,"d":"A simple pub-style family dinner","i":{"gammon":800,"eggs":5,"potatoes":1800,"peas":400}},{"id":"hampasta","n":"Ham & cheese pasta bake","cat":"Pork & sausage","e":"🧀","t":35,"d":"Creamy ham pasta with peas","i":{"ham":400,"pasta":500,"cheese":200,"milk":500,"peas":300,"flour":40}},{"id":"gammonroast","n":"Gammon roast dinner","cat":"Roast","e":"🍖","t":70,"d":"Gammon with roast potatoes and vegetables","i":{"gammon":1200,"potatoes":2000,"carrots":500,"broccoli":2,"gravy":70}},{"id":"fishpie","n":"Easy fish pie","cat":"Fish","e":"🥧","t":50,"d":"White fish, peas and creamy mash","i":{"whitefish":600,"potatoes":1800,"peas":350,"milk":500,"cheese":120,"flour":40}},{"id":"fishtacos","n":"Fish tacos","cat":"Fish","e":"🌮","t":30,"d":"Crispy fish wraps with salad and salsa","i":{"whitefish":600,"wraps":10,"lettuce":0.4,"salsa":180,"breadcrumbs":100}},{"id":"tunapasta","n":"Tuna pasta bake","cat":"Fish","e":"🐟","t":35,"d":"Tuna, tomato and cheesy pasta","i":{"tuna":435,"pasta":500,"passata":500,"cheese":180,"sweetcorn":250}},{"id":"tunajackets","n":"Tuna mayo jacket potatoes","cat":"Fish","e":"🥔","t":45,"d":"Baked potatoes with tuna mayo","i":{"potatoes":1800,"tuna":435,"mayo":120,"sweetcorn":250}},{"id":"salmonrice","n":"Salmon rice bowls","cat":"Fish","e":"🐟","t":30,"d":"Salmon, rice and green vegetables","i":{"salmon":600,"rice":450,"broccoli":2,"soy":60}},{"id":"tomatofish","n":"Tomato fish & rice","cat":"Fish","e":"🍅","t":30,"d":"White fish in a simple tomato sauce","i":{"whitefish":600,"rice":450,"passata":500,"peppers":2,"onions":150}},{"id":"fishwraps","n":"Fish finger wraps","cat":"Fish","e":"🌯","t":25,"d":"Crispy fish fingers, lettuce and wraps","i":{"fishfingers":20,"wraps":10,"lettuce":0.4,"mayo":100,"sweetcorn":200}},{"id":"chickpeacurry","n":"Chickpea curry","cat":"Vegetarian","e":"🍛","t":30,"d":"Chickpeas, vegetables, rice and naan","i":{"chickpeas":800,"rice":450,"curry":500,"onions":150,"spinach":200,"naan":4}},{"id":"lentilbolo","n":"Lentil bolognese","cat":"Vegetarian","e":"🍝","t":35,"d":"Rich tomato lentils with spaghetti","i":{"lentils":350,"spaghetti":500,"passata":500,"onions":200,"carrots":300,"stock":1}},{"id":"vegpastabake","n":"Vegetable pasta bake","cat":"Vegetarian","e":"🥦","t":40,"d":"Tomato pasta, vegetables and cheese","i":{"pasta":500,"passata":500,"mixed":600,"cheese":200}},{"id":"eggfriedrice","n":"Egg fried rice","cat":"Vegetarian","e":"🍳","t":20,"d":"Egg, rice and vegetables","i":{"rice":500,"eggs":6,"mixed":500,"soy":70}},{"id":"omelette","n":"Cheese omelette, wedges & peas","cat":"Vegetarian","e":"🍳","t":30,"d":"Simple eggs, cheese and crispy wedges","i":{"eggs":10,"cheese":180,"potatoes":1500,"peas":400}},{"id":"beanwraps","n":"Cheesy bean wraps","cat":"Vegetarian","e":"🌯","t":20,"d":"Beans, cheese, salsa and wraps","i":{"beans":840,"wraps":10,"cheese":180,"salsa":180,"sweetcorn":250}},{"id":"chickpeacouscous","n":"Chickpea couscous bowls","cat":"Vegetarian","e":"🥗","t":20,"d":"Chickpeas, peppers and couscous","i":{"chickpeas":800,"couscous":450,"peppers":2,"sweetcorn":250,"stock":1}},{"id":"vegnoodles","n":"Vegetable noodles","cat":"Vegetarian","e":"🍜","t":20,"d":"Fast vegetable noodle stir-fry","i":{"noodles":500,"mixed":650,"eggs":3,"soy":80}},{"id":"maccheese","n":"Macaroni-style cheese","cat":"Vegetarian","e":"🧀","t":35,"d":"Creamy cheesy pasta with broccoli","i":{"pasta":500,"cheese":250,"milk":700,"flour":50,"broccoli":1}},{"id":"tomatocheesepasta","n":"Tomato & cheese pasta","cat":"Vegetarian","e":"🍅","t":20,"d":"Cheap, quick and family friendly","i":{"pasta":500,"passata":500,"cheese":180,"onions":150}},{"id":"beanpotatobake","n":"Bean & potato bake","cat":"Vegetarian","e":"🥔","t":45,"d":"Baked beans under cheesy sliced potatoes","i":{"beans":840,"potatoes":1700,"cheese":180,"onions":150}},{"id":"broccolipasta","n":"Broccoli cheese pasta","cat":"Vegetarian","e":"🥦","t":30,"d":"Creamy broccoli and cheddar pasta","i":{"pasta":500,"broccoli":2,"cheese":220,"milk":500,"flour":40}},{"id":"breakfastdinner","n":"Eggs, beans & toast","cat":"Vegetarian","e":"🍳","t":15,"d":"Breakfast-for-dinner rescue meal","i":{"eggs":10,"beans":840,"bread":12,"cheese":100}},{"id":"roastchickenleft","n":"Roast chicken & vegetable leftovers bowl","cat":"Roast","e":"🍗","t":30,"d":"A simple roast-style one-pan dinner","i":{"chicken":700,"potatoes":1500,"carrots":450,"broccoli":1,"gravy":60}},{"id":"chickenhotpot","n":"Chicken & potato hotpot","cat":"Roast","e":"🥘","t":50,"d":"Chicken and vegetables under sliced potatoes","i":{"chicken":650,"potatoes":1600,"carrots":400,"peas":300,"stock":2}},{"id":"chickenalfredo","n":"Creamy chicken pasta","cat":"Chicken","e":"🍝","t":30,"d":"Creamy chicken pasta with peas","i":{"chicken":600,"pasta":500,"creamcheese":200,"peas":300,"cheese":80}},{"id":"chickenmushroom","n":"Chicken & mushroom pasta","cat":"Chicken","e":"🍄","t":30,"d":"Creamy chicken, mushrooms and pasta","i":{"chicken":550,"pasta":500,"mushrooms":300,"creamcheese":180,"onions":150}},{"id":"chickentomatobake","n":"Chicken tomato rice bake","cat":"Chicken","e":"🍅","t":40,"d":"Chicken, tomato, rice and melted cheese","i":{"chicken":600,"rice":450,"choppedtom":800,"cheese":160,"onions":150}},{"id":"chickensweetcornpasta","n":"Chicken & sweetcorn pasta","cat":"Chicken","e":"🌽","t":25,"d":"Quick chicken pasta with sweetcorn","i":{"chicken":550,"pasta":500,"sweetcorn":300,"creamcheese":160}},{"id":"chickenbroccoli","n":"Chicken & broccoli cheese bake","cat":"Chicken","e":"🥦","t":40,"d":"Chicken, broccoli and cheesy sauce","i":{"chicken":600,"broccoli":2,"potatoes":1400,"cheese":200,"milk":500,"flour":40}},{"id":"chickenbeanwraps","n":"Chicken & bean wraps","cat":"Chicken","e":"🌯","t":25,"d":"Chicken, beans and cheese in warm wraps","i":{"chicken":550,"wraps":10,"beans":420,"cheese":140,"salsa":150}},{"id":"chickenmushroomrice","n":"Chicken mushroom rice","cat":"Chicken","e":"🍚","t":30,"d":"Chicken, mushrooms and savoury rice","i":{"chicken":600,"rice":450,"mushrooms":300,"onions":150,"stock":2}},{"id":"chickenpea_pasta","n":"Chicken & pea pasta","cat":"Chicken","e":"🫛","t":25,"d":"Simple chicken pasta with peas and cheese","i":{"chicken":550,"pasta":500,"peas":350,"cheese":140}},{"id":"chickencouscous2","n":"Tomato chicken couscous","cat":"Chicken","e":"🥣","t":25,"d":"Chicken, tomato and fluffy couscous","i":{"chicken":600,"couscous":450,"choppedtom":400,"peppers":2,"stock":1}},{"id":"chickenpizzawraps","n":"Chicken pizza wraps","cat":"Chicken","e":"🍕","t":25,"d":"Crispy wraps with chicken, tomato and cheese","i":{"chicken":500,"wraps":8,"passata":300,"cheese":180,"peppers":2}},{"id":"chickennuggetstyle","n":"Homemade chicken bites & wedges","cat":"Chicken","e":"🍗","t":35,"d":"Crispy chicken bites with potato wedges","i":{"chicken":700,"breadcrumbs":160,"eggs":2,"potatoes":1600,"peas":350}},{"id":"chickenbbqrice","n":"BBQ chicken rice bowls","cat":"Chicken","e":"🍚","t":25,"d":"BBQ chicken, sweetcorn and rice","i":{"chicken":650,"rice":450,"bbq":150,"sweetcorn":300,"peppers":2}},{"id":"chickencheesewrap","n":"Cheesy chicken wraps","cat":"Chicken","e":"🧀","t":20,"d":"Chicken, cheese and salad wraps","i":{"chicken":550,"wraps":10,"cheese":160,"lettuce":0.4,"mayo":100}},{"id":"chickenvegsoup","n":"Chicken & vegetable soup with bread","cat":"Chicken","e":"🍲","t":35,"d":"A warming chicken and vegetable bowl","i":{"chicken":450,"carrots":400,"mixed":500,"stock":3,"bread":10}},{"id":"chickenpotatocurry","n":"Chicken & potato curry","cat":"Chicken","e":"🍛","t":35,"d":"Chicken and potatoes in a mild curry sauce","i":{"chicken":550,"potatoes":1000,"curry":500,"rice":350,"onions":150}},{"id":"chickenham_bake","n":"Chicken & ham pasta bake","cat":"Chicken","e":"🥓","t":40,"d":"Chicken, ham and cheese pasta bake","i":{"chicken":450,"ham":250,"pasta":500,"cheese":200,"milk":500,"flour":40}},{"id":"beefcottagepots","n":"Cheesy cottage potato bake","cat":"Beef","e":"🥔","t":45,"d":"Savoury beef under cheesy potatoes","i":{"beef":500,"potatoes":1700,"onions":150,"carrots":300,"cheese":160,"gravy":50}},{"id":"beefrice","n":"Beef & vegetable rice","cat":"Beef","e":"🍚","t":25,"d":"Quick beef mince and vegetable rice","i":{"beef":500,"rice":450,"mixed":500,"soy":60}},{"id":"beefnoodles","n":"Beef noodle stir-fry","cat":"Beef","e":"🍜","t":25,"d":"Beef, vegetables and noodles","i":{"beef":500,"noodles":500,"mixed":500,"soy":80}},{"id":"beefbeanrice","n":"Beef & bean rice bowls","cat":"Beef","e":"🥣","t":30,"d":"Beef, beans, tomato and rice","i":{"beef":450,"rice":450,"beans":420,"choppedtom":400,"peppers":2}},{"id":"beefwrapbake","n":"Cheesy beef wrap bake","cat":"Beef","e":"🌯","t":40,"d":"Beef wraps baked with tomato and cheese","i":{"beef":500,"wraps":8,"passata":500,"cheese":180,"onions":150}},{"id":"beefmushroompasta","n":"Beef & mushroom pasta","cat":"Beef","e":"🍄","t":30,"d":"Creamy beef and mushroom pasta","i":{"beef":500,"pasta":500,"mushrooms":300,"creamcheese":180,"onions":150}},{"id":"beeftomatorice","n":"Tomato beef rice","cat":"Beef","e":"🍅","t":30,"d":"Beef, peppers and tomato over rice","i":{"beef":500,"rice":450,"passata":500,"peppers":2,"onions":150}},{"id":"beefcheesypasta","n":"Cheesy beef pasta","cat":"Beef","e":"🧀","t":25,"d":"Fast beef pasta with melted cheddar","i":{"beef":500,"pasta":500,"passata":400,"cheese":180}},{"id":"beefpotatoonepan","n":"One-pan beef & potatoes","cat":"Beef","e":"🥘","t":35,"d":"Beef mince, potatoes and vegetables","i":{"beef":500,"potatoes":1400,"mixed":450,"onions":150,"stock":2}},{"id":"beefquesadilla","n":"Beef & cheese quesadillas","cat":"Beef","e":"🌮","t":25,"d":"Crispy beef and cheese folded wraps","i":{"beef":500,"wraps":10,"cheese":200,"salsa":180,"peppers":2}},{"id":"beefmeatballrice","n":"Beef meatballs & tomato rice","cat":"Beef","e":"🍅","t":35,"d":"Tender meatballs with tomato rice","i":{"beef":500,"breadcrumbs":80,"rice":450,"passata":500,"onions":150}},{"id":"beefshepherdwraps","n":"Cottage pie wraps","cat":"Beef","e":"🌯","t":30,"d":"Savoury beef and mash in toasted wraps","i":{"beef":500,"potatoes":1000,"wraps":8,"gravy":50,"peas":250}},{"id":"beefburgerbowl","n":"Burger bowls with wedges","cat":"Beef","e":"🍔","t":30,"d":"All the burger flavour without the bun","i":{"beef":600,"potatoes":1500,"lettuce":0.6,"cheese":150,"salsa":120}},{"id":"sausagebeanpasta","n":"Sausage & bean pasta","cat":"Pork & sausage","e":"🍝","t":30,"d":"Sausage, beans and tomato pasta","i":{"sausages":8,"pasta":500,"beans":420,"passata":500,"onions":150}},{"id":"sausagecheesybake","n":"Cheesy sausage pasta bake","cat":"Pork & sausage","e":"🧀","t":40,"d":"Sausage pasta under bubbling cheese","i":{"sausages":8,"pasta":500,"passata":500,"cheese":200}},{"id":"sausagecurry","n":"Sausage curry & rice","cat":"Pork & sausage","e":"🍛","t":35,"d":"Mild sausage curry with rice","i":{"sausages":10,"rice":450,"curry":500,"onions":150,"peas":250}},{"id":"sausagenoodles","n":"Sausage noodles","cat":"Pork & sausage","e":"🍜","t":25,"d":"Sliced sausage, veg and noodles","i":{"sausages":8,"noodles":500,"mixed":500,"soy":70}},{"id":"sausagewraps","n":"Sausage & cheese wraps","cat":"Pork & sausage","e":"🌯","t":25,"d":"Sausage, cheese and salad wraps","i":{"sausages":8,"wraps":10,"cheese":150,"lettuce":0.4,"salsa":150}},{"id":"sausagepotatohash","n":"Sausage potato hash","cat":"Pork & sausage","e":"🥔","t":35,"d":"Crispy potatoes, sausage and veg","i":{"sausages":8,"potatoes":1500,"onions":150,"peppers":2,"peas":250}},{"id":"porkfriedrice","n":"Pork egg fried rice","cat":"Pork & sausage","e":"🍳","t":25,"d":"Pork, egg, rice and vegetables","i":{"pork":500,"rice":450,"eggs":4,"mixed":450,"soy":70}},{"id":"porkpasta","n":"Pork tomato pasta","cat":"Pork & sausage","e":"🍝","t":30,"d":"Pork mince in a simple tomato sauce","i":{"pork":500,"pasta":500,"passata":500,"onions":150,"cheese":100}},{"id":"porkrice","n":"Pork & vegetable rice","cat":"Pork & sausage","e":"🍚","t":25,"d":"Quick pork mince rice bowl","i":{"pork":500,"rice":450,"mixed":500,"soy":70}},{"id":"porkbeanwrap","n":"Pork & bean wraps","cat":"Pork & sausage","e":"🌯","t":25,"d":"Pork, beans and salsa wraps","i":{"pork":500,"wraps":10,"beans":420,"salsa":180,"cheese":120}},{"id":"baconpeapasta","n":"Bacon & pea pasta","cat":"Pork & sausage","e":"🥓","t":20,"d":"Quick creamy bacon and pea pasta","i":{"bacon":250,"pasta":500,"peas":350,"creamcheese":180}},{"id":"baconcheeserice","n":"Bacon, cheese & vegetable rice","cat":"Pork & sausage","e":"🥓","t":25,"d":"Smoky bacon rice with melted cheese","i":{"bacon":250,"rice":450,"mixed":450,"cheese":150}},{"id":"hamfriedrice","n":"Ham egg fried rice","cat":"Pork & sausage","e":"🍳","t":20,"d":"Ham, egg, vegetables and rice","i":{"ham":300,"rice":450,"eggs":4,"mixed":450,"soy":60}},{"id":"tunapasta2","n":"Creamy tuna pasta","cat":"Fish","e":"🐟","t":20,"d":"Tuna, peas and creamy pasta","i":{"tuna":435,"pasta":500,"peas":300,"creamcheese":180}},{"id":"tunatomatopasta","n":"Tuna tomato pasta","cat":"Fish","e":"🍅","t":20,"d":"Simple tuna and tomato pasta","i":{"tuna":435,"pasta":500,"passata":500,"sweetcorn":250}},{"id":"tunarice","n":"Tuna & sweetcorn rice","cat":"Fish","e":"🌽","t":20,"d":"Tuna, sweetcorn and rice bowls","i":{"tuna":435,"rice":450,"sweetcorn":300,"mayo":100}},{"id":"fishrice","n":"Crispy fish & rice","cat":"Fish","e":"🐟","t":30,"d":"Crispy white fish with vegetables and rice","i":{"whitefish":600,"breadcrumbs":120,"eggs":2,"rice":450,"mixed":450}},{"id":"fishwedges","n":"Breaded fish & wedges","cat":"Fish","e":"🐟","t":35,"d":"Crispy fish, wedges and peas","i":{"whitefish":600,"breadcrumbs":120,"eggs":2,"potatoes":1600,"peas":350}},{"id":"salmonpasta","n":"Salmon & pea pasta","cat":"Fish","e":"🐟","t":30,"d":"Salmon, peas and creamy pasta","i":{"salmon":600,"pasta":500,"peas":300,"creamcheese":180}},{"id":"salmontomato","n":"Tomato salmon pasta","cat":"Fish","e":"🍅","t":30,"d":"Salmon and pasta in tomato sauce","i":{"salmon":600,"pasta":500,"passata":500,"spinach":180}},{"id":"salmonpotatoes","n":"Salmon, potatoes & broccoli","cat":"Fish","e":"🥦","t":35,"d":"Simple salmon tray dinner","i":{"salmon":600,"potatoes":1600,"broccoli":2}},{"id":"tunawraps","n":"Tuna sweetcorn wraps","cat":"Fish","e":"🌯","t":15,"d":"No-fuss tuna mayo wraps","i":{"tuna":435,"wraps":10,"sweetcorn":250,"mayo":120,"lettuce":0.4}},{"id":"fishfingerbuns","n":"Fish finger sandwiches & wedges","cat":"Fish","e":"🥪","t":30,"d":"Fish fingers in buns with crispy wedges","i":{"fishfingers":20,"buns":6,"potatoes":1500,"lettuce":0.4,"mayo":100}},{"id":"fishpasta","n":"White fish tomato pasta","cat":"Fish","e":"🍝","t":30,"d":"Flaked white fish with tomato pasta","i":{"whitefish":600,"pasta":500,"passata":500,"onions":150}},{"id":"tunaquesadilla","n":"Tuna & cheese quesadillas","cat":"Fish","e":"🧀","t":20,"d":"Crispy tuna and cheese folded wraps","i":{"tuna":435,"wraps":10,"cheese":180,"sweetcorn":250}},{"id":"salmonfriedrice","n":"Salmon egg fried rice","cat":"Fish","e":"🍳","t":30,"d":"Salmon, egg, rice and vegetables","i":{"salmon":500,"rice":450,"eggs":3,"mixed":450,"soy":60}},{"id":"lentilcurry","n":"Red lentil curry","cat":"Vegetarian","e":"🍛","t":30,"d":"Mild lentil curry with rice","i":{"lentils":350,"rice":450,"curry":500,"onions":150,"spinach":180}},{"id":"beanrice","n":"Tomato bean rice","cat":"Vegetarian","e":"🍅","t":25,"d":"Beans, tomato, peppers and rice","i":{"beans":840,"rice":450,"choppedtom":400,"peppers":2,"onions":150}},{"id":"chickpearice","n":"Chickpea tomato rice","cat":"Vegetarian","e":"🥣","t":25,"d":"Chickpeas, tomato and vegetables with rice","i":{"chickpeas":800,"rice":450,"choppedtom":400,"mixed":350}},{"id":"lentilpasta","n":"Tomato lentil pasta","cat":"Vegetarian","e":"🍝","t":30,"d":"Lentils and tomato with pasta","i":{"lentils":300,"pasta":500,"passata":500,"onions":150,"carrots":250}},{"id":"cheesebeanquesadilla","n":"Bean & cheese quesadillas","cat":"Vegetarian","e":"🧀","t":20,"d":"Crispy bean and cheese wraps","i":{"beans":840,"wraps":10,"cheese":200,"salsa":150}},{"id":"chickpeawraps","n":"Chickpea salad wraps","cat":"Vegetarian","e":"🌯","t":20,"d":"Chickpeas, lettuce and creamy dressing","i":{"chickpeas":800,"wraps":10,"lettuce":0.4,"mayo":100,"sweetcorn":250}},{"id":"vegtraybake","n":"Vegetable traybake with couscous","cat":"Vegetarian","e":"🥕","t":35,"d":"Roasted vegetables with fluffy couscous","i":{"potatoes":1000,"carrots":400,"peppers":3,"courgettes":2,"couscous":400,"stock":1}},{"id":"mushroompasta","n":"Creamy mushroom pasta","cat":"Vegetarian","e":"🍄","t":25,"d":"Mushrooms in a creamy pasta sauce","i":{"mushrooms":400,"pasta":500,"creamcheese":200,"onions":150,"cheese":80}},{"id":"mushroomrice","n":"Mushroom & pea rice","cat":"Vegetarian","e":"🍚","t":25,"d":"Mushrooms, peas and savoury rice","i":{"mushrooms":400,"rice":450,"peas":350,"onions":150,"stock":2}},{"id":"broccolirice","n":"Cheesy broccoli rice","cat":"Vegetarian","e":"🥦","t":25,"d":"Broccoli, rice and melted cheddar","i":{"broccoli":2,"rice":450,"cheese":200,"milk":300}},{"id":"vegcouscous","n":"Vegetable couscous","cat":"Vegetarian","e":"🥗","t":20,"d":"Fast couscous with colourful vegetables","i":{"couscous":450,"mixed":550,"stock":1,"chickpeas":400}},{"id":"beanpasta","n":"Cheesy bean pasta","cat":"Vegetarian","e":"🫘","t":25,"d":"Beans and tomato folded through pasta","i":{"beans":840,"pasta":500,"passata":400,"cheese":160}},{"id":"spinachpasta","n":"Spinach cream cheese pasta","cat":"Vegetarian","e":"🌿","t":20,"d":"Creamy spinach pasta","i":{"spinach":240,"pasta":500,"creamcheese":200,"cheese":80}},{"id":"tomatorice","n":"Tomato vegetable rice","cat":"Vegetarian","e":"🍅","t":25,"d":"Tomato rice with mixed vegetables","i":{"rice":450,"choppedtom":400,"mixed":500,"onions":150}},{"id":"eggjacket","n":"Egg mayo jacket potatoes","cat":"Vegetarian","e":"🥔","t":45,"d":"Baked potatoes with egg mayo","i":{"potatoes":1800,"eggs":8,"mayo":120,"sweetcorn":250}},{"id":"cheesepotatopie","n":"Cheese & potato pie","cat":"Vegetarian","e":"🥧","t":45,"d":"Cheesy mashed potato bake with peas","i":{"potatoes":1800,"cheese":250,"milk":400,"peas":350}},{"id":"vegpizza","n":"Vegetable tortilla pizzas","cat":"Vegetarian","e":"🍕","t":25,"d":"Crispy vegetable pizzas on wraps","i":{"wraps":10,"passata":300,"cheese":220,"peppers":2,"mushrooms":250}},{"id":"beanwedges","n":"Cheesy beans & wedges","cat":"Vegetarian","e":"🥔","t":30,"d":"Crispy wedges topped with beans and cheese","i":{"potatoes":1800,"beans":840,"cheese":180}},{"id":"lentilpie","n":"Lentil cottage pie","cat":"Vegetarian","e":"🥧","t":45,"d":"Savoury lentils under creamy mash","i":{"lentils":350,"potatoes":1800,"carrots":350,"peas":300,"onions":150,"stock":2}},{"id":"chickpeapasta","n":"Chickpea tomato pasta","cat":"Vegetarian","e":"🍝","t":25,"d":"Chickpeas in a simple tomato pasta sauce","i":{"chickpeas":800,"pasta":500,"passata":500,"spinach":180}},{"id":"roastgammon2","n":"Gammon, mash & vegetables","cat":"Roast","e":"🍖","t":60,"d":"Gammon with mash, carrots and peas","i":{"gammon":1100,"potatoes":1800,"carrots":450,"peas":350,"gravy":60}},{"id":"chickenroasttray","n":"Easy chicken roast tray","cat":"Roast","e":"🍗","t":55,"d":"Chicken, roast potatoes and vegetables on one tray","i":{"chicken":800,"potatoes":1800,"carrots":500,"broccoli":1,"gravy":60}},{"id":"sausageroast","n":"Sausage roast dinner","cat":"Roast","e":"🌭","t":45,"d":"Sausages with roast potatoes and vegetables","i":{"sausages":10,"potatoes":1800,"carrots":450,"broccoli":1,"gravy":60}},{"id":"chickenpie2","n":"Chicken & vegetable mash pie","cat":"Roast","e":"🥧","t":50,"d":"Chicken and vegetables under mashed potato","i":{"chicken":600,"potatoes":1700,"mixed":500,"stock":2,"cheese":100}},{"id":"beefpotpie","n":"Beef & vegetable pastry pie","cat":"Roast","e":"🥧","t":55,"d":"Savoury beef filling under crisp pastry","i":{"beef":500,"mixed":450,"onions":150,"gravy":60,"pastry":375}},{"id":"sausagepie","n":"Sausage & bean pie","cat":"Roast","e":"🥧","t":50,"d":"Sausage and beans under mashed potato","i":{"sausages":8,"beans":840,"potatoes":1700,"cheese":120}},{"id":"roastfish","n":"Roast-style fish dinner","cat":"Roast","e":"🐟","t":45,"d":"White fish with roast potatoes and vegetables","i":{"whitefish":650,"potatoes":1800,"carrots":450,"broccoli":1,"gravy":50}},{"id":"vegroast","n":"Vegetable roast with cheesy potatoes","cat":"Roast","e":"🥦","t":45,"d":"Roast vegetables, potatoes and cheese","i":{"potatoes":1800,"carrots":500,"broccoli":2,"peppers":2,"cheese":180,"gravy":50}},{"id":"hamcheesepie","n":"Ham & cheese potato pie","cat":"Roast","e":"🥧","t":45,"d":"Ham and peas under cheesy mash","i":{"ham":400,"potatoes":1800,"peas":350,"cheese":200,"milk":300}},{"id":"tofuteriyakirice","n":"Tofu teriyaki rice bowls","cat":"Vegetarian","e":"🥢","t":25,"d":"Crisp tofu, vegetables and rice","i":{"tofu":600,"rice":450,"mixed":500,"teriyaki":100}},{"id":"tofuvegnoodles","n":"Tofu vegetable noodles","cat":"Vegetarian","e":"🍜","t":25,"d":"Tofu and vegetables tossed with noodles","i":{"tofu":600,"noodles":500,"mixed":500,"soy":70}},{"id":"tofuncurry","n":"Tofu & spinach curry","cat":"Vegetarian","e":"🍛","t":30,"d":"Plant-based curry with tofu and spinach","i":{"tofu":600,"rice":450,"curry":500,"spinach":200,"onions":150}},{"id":"tempehrice","n":"Tempeh vegetable rice bowls","cat":"Vegetarian","e":"🌱","t":30,"d":"Savoury tempeh with rice and vegetables","i":{"tempeh":500,"rice":450,"mixed":500,"soy":70}},{"id":"tempehwraps","n":"Tempeh salad wraps","cat":"Vegetarian","e":"🌯","t":25,"d":"Warm tempeh, crunchy salad and wraps","i":{"tempeh":500,"wraps":10,"lettuce":0.4,"peppers":2,"salsa":180}},{"id":"falafelbowls","n":"Falafel rice bowls","cat":"Vegetarian","e":"🧆","t":25,"d":"Falafel, rice, salad and hummus","i":{"falafel":600,"rice":450,"hummus":200,"lettuce":0.6,"cucumber":1}},{"id":"falafelwraps","n":"Falafel & hummus wraps","cat":"Vegetarian","e":"🧆","t":20,"d":"Quick falafel wraps with crisp salad","i":{"falafel":600,"wraps":10,"hummus":200,"lettuce":0.4,"cucumber":1}},{"id":"blackbeantacos","n":"Black bean tacos","cat":"Vegetarian","e":"🌮","t":20,"d":"Black beans, peppers, salsa and crunchy salad","i":{"blackbeans":800,"wraps":10,"peppers":2,"salsa":200,"lettuce":0.4}},{"id":"blackbeanrice","n":"Black bean rice bowls","cat":"Vegetarian","e":"🫘","t":25,"d":"Black beans, sweetcorn and tomato rice bowls","i":{"blackbeans":800,"rice":450,"sweetcorn":300,"choppedtom":400,"peppers":2}},{"id":"mixedbeanchilli","n":"Three-bean chilli & rice","cat":"Vegetarian","e":"🫘","t":30,"d":"Hearty mixed bean chilli with rice","i":{"mixedbeans":800,"kidney":400,"rice":450,"choppedtom":800,"onions":150,"peppers":2}},{"id":"lentilshepherd","n":"Lentil shepherd's pie","cat":"Vegetarian","e":"🥧","t":45,"d":"Green lentils under fluffy potato","i":{"greenlentils":800,"potatoes":1800,"carrots":400,"peas":300,"onions":150,"gravy":60}},{"id":"puytray","n":"Puy lentil roast vegetable bowls","cat":"Vegetarian","e":"🥕","t":35,"d":"Puy lentils with roasted vegetables","i":{"puylentils":500,"potatoes":1000,"carrots":400,"peppers":2,"onions":150}},{"id":"cannellinipasta","n":"Cannellini tomato pasta","cat":"Vegetarian","e":"🍝","t":25,"d":"Creamy beans in a tomato pasta sauce","i":{"cannellini":800,"pasta":500,"passata":500,"spinach":180,"onions":150}},{"id":"butterbeancurry","n":"Butter bean curry","cat":"Vegetarian","e":"🍛","t":30,"d":"Creamy-style butter bean curry with rice","i":{"butterbeans":800,"rice":450,"curry":500,"spinach":180,"onions":150}},{"id":"edamamefriedrice","n":"Edamame vegetable fried rice","cat":"Vegetarian","e":"🌱","t":20,"d":"Protein-rich edamame with rice and vegetables","i":{"edamame":500,"rice":450,"mixed":500,"soy":70}},{"id":"halloumibowls","n":"Halloumi & chickpea bowls","cat":"Vegetarian","e":"🧀","t":25,"d":"Golden halloumi, chickpeas and vegetables","i":{"halloumi":450,"chickpeas":800,"rice":400,"peppers":2,"spinach":150}},{"id":"halloumiwraps","n":"Halloumi salad wraps","cat":"Vegetarian","e":"🌯","t":20,"d":"Warm halloumi with salad and salsa","i":{"halloumi":450,"wraps":10,"lettuce":0.4,"cucumber":1,"salsa":180}},{"id":"eggbeanrice","n":"Egg & bean rice bowls","cat":"Vegetarian","e":"🍳","t":25,"d":"Egg, beans and vegetables over rice","i":{"eggs":8,"blackbeans":400,"rice":450,"mixed":400,"soy":50}},{"id":"eggchickpeacurry","n":"Egg & chickpea curry","cat":"Vegetarian","e":"🥚","t":30,"d":"Eggs and chickpeas in a mild curry sauce","i":{"eggs":10,"chickpeas":800,"rice":450,"curry":500,"spinach":150}},{"id":"tofupeanutrice","n":"Peanut tofu rice bowls","cat":"Vegetarian","e":"🥜","t":25,"d":"Tofu and vegetables with a peanut-soy glaze","i":{"tofu":600,"rice":450,"mixed":450,"peanutbutter":120,"soy":60}},{"id":"chickenkorma2","n":"Chicken korma & rice","cat":"Chicken","e":"🍛","t":30,"d":"Mild creamy family curry with fluffy rice","i":{"chicken":650,"rice":450,"kormasauce":500,"peas":300}},{"id":"chickentikkabowls","n":"Chicken tikka rice bowls","cat":"Chicken","e":"🍚","t":30,"d":"Mild tikka chicken with rice and cool cucumber","i":{"chicken":650,"rice":450,"tikkasauce":500,"cucumber":1,"plainyoghurt":150}},{"id":"chickenlemonrice","n":"Lemon herb chicken & rice","cat":"Chicken","e":"🍋","t":25,"d":"Fresh, simple chicken with green beans and rice","i":{"chicken":650,"rice":450,"greenbeans":400,"lemons":1,"thyme":8}},{"id":"chickenwedgescorn","n":"Chicken, homemade wedges & corn","cat":"Chicken","e":"🍗","t":35,"d":"Oven chicken with fresh potato wedges and corn on the cob","i":{"chicken":700,"potatoes":1700,"freshcorn":5,"paprika":10}},{"id":"chickenleekmashpie","n":"Chicken & leek mash pie","cat":"Chicken","e":"🥧","t":50,"d":"Family chicken and leek filling under fluffy mash","i":{"chicken":650,"potatoes":1700,"leeks":300,"carrots":300,"stock":2,"creamcheese":150}},{"id":"chickenmeatballrice","n":"Chicken meatballs & tomato rice","cat":"Chicken","e":"🍅","t":35,"d":"Homemade chicken meatballs in tomato sauce with rice","i":{"chickenmince":600,"rice":450,"passata":500,"breadcrumbs":80,"eggs":1}},{"id":"chickenpolenta","n":"Chicken tomato polenta bowls","cat":"Chicken","e":"🥣","t":30,"d":"Soft polenta topped with tomato chicken and courgette","i":{"chicken":600,"polenta":400,"passata":500,"courgettes":2}},{"id":"chickenquinoatray","n":"Chicken & roast veg quinoa","cat":"Chicken","e":"🥕","t":35,"d":"Roasted chicken and vegetables with fluffy quinoa","i":{"chicken":650,"quinoa":400,"peppers":2,"courgettes":2,"carrots":300}},{"id":"chickencorntacos","n":"Chicken & sweetcorn corn tacos","cat":"Chicken","e":"🌮","t":25,"d":"Chicken, sweetcorn and salad in corn tortillas","i":{"chicken":600,"tortillas":10,"sweetcorn":300,"lettuce":0.4,"salsa":180}},{"id":"chickengravyMash","n":"Chicken, mash & peas","cat":"Chicken","e":"🍽️","t":30,"d":"Simple family chicken with mash, peas and gravy","i":{"chicken":650,"potatoes":1700,"peas":400,"carrots":300,"gravy":60}},{"id":"beefstewmash","n":"Beef stew & mash","cat":"Beef","e":"🥘","t":60,"d":"Slow-style beef and vegetables with creamy mash","i":{"dicedbeef":650,"potatoes":1700,"carrots":400,"leeks":300,"stock":3}},{"id":"beeflasagne2","n":"Family beef lasagne","cat":"Beef","e":"🍝","t":55,"d":"Classic beef and tomato lasagne with a cheesy top","i":{"beef":600,"lasagne":500,"passata":700,"cheese":220,"milk":400,"flour":50}},{"id":"meatloafmash","n":"Meatloaf, mash & peas","cat":"Beef","e":"🍽️","t":55,"d":"Homemade beef meatloaf with mash and peas","i":{"beef":650,"breadcrumbs":100,"eggs":2,"potatoes":1700,"peas":400}},{"id":"steakwedges","n":"Beef steak & homemade wedges","cat":"Beef","e":"🥩","t":30,"d":"Quick steak strips with fresh potato wedges and green beans","i":{"beefsteak":600,"potatoes":1700,"greenbeans":400}},{"id":"chillijackets2","n":"Chilli-loaded jacket potatoes","cat":"Beef","e":"🥔","t":45,"d":"Crisp jackets piled with mild beef and bean chilli","i":{"beef":500,"potatoes":1800,"kidney":400,"choppedtom":800,"peppers":2}},{"id":"beefpolenta","n":"Beef tomato polenta bowls","cat":"Beef","e":"🥣","t":30,"d":"Savoury tomato beef spooned over soft polenta","i":{"beef":500,"polenta":400,"passata":500,"carrots":250}},{"id":"beeftacobowl","n":"Beef taco rice bowls","cat":"Beef","e":"🌮","t":25,"d":"Beef, black beans, sweetcorn and salsa over rice","i":{"beef":500,"rice":450,"blackbeans":400,"sweetcorn":250,"salsa":180,"lettuce":0.6}},{"id":"beefsweetpotatohash","n":"Beef & sweet potato hash","cat":"Beef","e":"🍠","t":30,"d":"Colourful one-pan beef, sweet potato and peas","i":{"beef":500,"sweetpotatoes":1200,"peppers":2,"peas":300}},{"id":"porkchopsmash","n":"Pork chops, mash & green beans","cat":"Pork & sausage","e":"🍽️","t":30,"d":"Simple pork chops with mash and green vegetables","i":{"porkchops":700,"potatoes":1700,"greenbeans":400,"gravy":50}},{"id":"porkapplewedges","n":"Pork loin, wedges & apple slaw","cat":"Pork & sausage","e":"🍎","t":35,"d":"Pork loin with homemade wedges and crunchy apple cabbage slaw","i":{"porkloin":700,"potatoes":1600,"cabbage":1,"apples":2,"mayo":100}},{"id":"porkpepperrice","n":"Pork & pepper rice skillet","cat":"Pork & sausage","e":"🍚","t":25,"d":"Quick pork, peppers and sweetcorn with rice","i":{"dicedpork":600,"rice":450,"peppers":2,"sweetcorn":250,"paprika":10}},{"id":"bbqporkwedges","n":"BBQ pork & homemade wedges","cat":"Pork & sausage","e":"🥔","t":35,"d":"Sticky-style pork with fresh wedges and corn","i":{"dicedpork":600,"potatoes":1700,"bbq":150,"freshcorn":5}},{"id":"porkburgerswedges","n":"Homemade pork burgers & wedges","cat":"Pork & sausage","e":"🍔","t":35,"d":"Pork burgers with crisp homemade potato wedges","i":{"pork":600,"buns":6,"potatoes":1600,"lettuce":0.4}},{"id":"sausagechipsbeans2","n":"Sausage, homemade chips & beans","cat":"Pork & sausage","e":"🌭","t":35,"d":"A familiar family tea with fresh-cut chips","i":{"sausages":10,"potatoes":1800,"beans":840}},{"id":"baconeggskillet","n":"Bacon, egg & potato skillet","cat":"Pork & sausage","e":"🍳","t":30,"d":"Crispy potatoes with bacon, peas and eggs","i":{"bacon":300,"eggs":6,"potatoes":1500,"peas":300}},{"id":"gammonpineapplerice","n":"Gammon & pineapple rice bowls","cat":"Pork & sausage","e":"🍍","t":30,"d":"Sweet-savoury gammon, pineapple, peas and rice","i":{"gammon":800,"rice":450,"pineapple":0.6,"peas":300}},{"id":"codchipspeas2","n":"Cod, homemade chips & peas","cat":"Fish","e":"🐟","t":35,"d":"Simple cod with fresh-cut chips and peas","i":{"cod":650,"potatoes":1800,"peas":400,"lemons":1}},{"id":"salmonwedgesbeans","n":"Salmon, wedges & green beans","cat":"Fish","e":"🐟","t":35,"d":"Salmon with homemade wedges, green beans and lemon","i":{"salmon":600,"potatoes":1600,"greenbeans":400,"lemons":1}},{"id":"tunafishcakeshome","n":"Homemade tuna fishcakes & peas","cat":"Fish","e":"🐟","t":40,"d":"Crisp potato and tuna fishcakes with peas","i":{"tuna":580,"potatoes":1400,"eggs":2,"breadcrumbs":120,"peas":400}},{"id":"prawntomatorice","n":"Prawn tomato rice","cat":"Fish","e":"🍤","t":25,"d":"Quick prawns, tomato, peppers and spinach with rice","i":{"prawns":600,"rice":450,"choppedtom":400,"peppers":2,"spinach":180}},{"id":"mackerelpotatosalad","n":"Mackerel & warm potato salad","cat":"Fish","e":"🐟","t":25,"d":"Mackerel with potatoes, green beans, tomatoes and lemon","i":{"mackerel":600,"potatoes":1400,"greenbeans":350,"tomatoes":4,"lemons":1}},{"id":"sardinetomatopasta","n":"Sardine tomato pasta","cat":"Fish","e":"🍝","t":20,"d":"Budget-friendly sardines in a simple tomato pasta","i":{"sardines":480,"pasta":500,"passata":500,"spinach":150}},{"id":"pollockpotatotray","n":"Pollock, potatoes & green beans tray","cat":"Fish","e":"🐟","t":40,"d":"One-tray pollock with potatoes, carrots and green beans","i":{"pollock":650,"potatoes":1600,"greenbeans":350,"carrots":350}},{"id":"salmonquinoa","n":"Salmon & roast veg quinoa","cat":"Fish","e":"🥗","t":30,"d":"Salmon with quinoa, courgette, peppers and lemon","i":{"salmon":600,"quinoa":400,"courgettes":2,"peppers":2,"lemons":1}},{"id":"veggieburgerswedges","n":"Veggie burgers & homemade wedges","cat":"Vegetarian","e":"🍔","t":30,"d":"Vegetable burgers with fresh potato wedges and salad","i":{"veggieburgers":6,"buns":6,"potatoes":1600,"lettuce":0.4}},{"id":"vegansausagemash","n":"Vegan sausages, mash & peas","cat":"Vegetarian","e":"🌱","t":30,"d":"Plant-based sausages with mash, peas and gravy","i":{"vegansausages":10,"potatoes":1700,"peas":400,"gravy":60}},{"id":"sweetpotatochickpeacurry2","n":"Sweet potato & chickpea curry","cat":"Vegetarian","e":"🍛","t":35,"d":"Naturally hearty curry with rice and spinach","i":{"sweetpotatoes":1000,"chickpeas":800,"rice":450,"coconutmilk":400,"currypowder":15,"spinach":180}},{"id":"lentildhal2","n":"Red lentil dhal & rice","cat":"Vegetarian","e":"🥣","t":35,"d":"Comforting lentil and coconut dhal with rice","i":{"lentils":400,"rice":450,"coconutmilk":400,"currypowder":15,"spinach":180}},{"id":"butterbeanpotstew","n":"Butter bean & potato tomato stew","cat":"Vegetarian","e":"🥘","t":35,"d":"Filling butter beans, potatoes and vegetables in tomato sauce","i":{"butterbeans":800,"potatoes":1200,"choppedtom":800,"carrots":300,"spinach":150}},{"id":"cauliflowercheeseroast","n":"Cauliflower cheese & roast potatoes","cat":"Vegetarian","e":"🥦","t":45,"d":"Classic cauliflower cheese with crisp roast potatoes","i":{"cauliflower":2,"potatoes":1600,"cheese":220,"milk":500,"flour":60}},{"id":"eggchipspeas2","n":"Eggs, homemade chips & peas","cat":"Vegetarian","e":"🍳","t":30,"d":"Simple eggs with fresh-cut chips and peas","i":{"eggs":10,"potatoes":1800,"peas":400}},{"id":"vegfrittatawedges","n":"Vegetable frittata & wedges","cat":"Vegetarian","e":"🍳","t":35,"d":"Egg, pepper and spinach frittata with homemade wedges","i":{"eggs":10,"peppers":2,"spinach":180,"potatoes":1500}},{"id":"falafelwedges2","n":"Falafel, hummus & homemade wedges","cat":"Vegetarian","e":"🧆","t":30,"d":"Falafel with fresh wedges, hummus and crisp salad","i":{"falafel":600,"potatoes":1500,"hummus":220,"lettuce":0.4,"cucumber":1}},{"id":"blackbeanloadedwedges","n":"Black bean loaded wedges","cat":"Vegetarian","e":"🥔","t":30,"d":"Homemade wedges topped with black beans, sweetcorn and salsa","i":{"blackbeans":800,"potatoes":1700,"sweetcorn":250,"salsa":200,"avocado":2}},{"id":"mushroomstroganoff2","n":"Mushroom stroganoff & rice","cat":"Vegetarian","e":"🍄","t":25,"d":"Creamy paprika mushrooms with peas and rice","i":{"mushrooms":500,"rice":450,"creamcheese":200,"peas":300,"paprika":10}},{"id":"tofusweetpotatocurry","n":"Tofu & sweet potato curry","cat":"Vegetarian","e":"🍛","t":35,"d":"Tofu, sweet potato and spinach curry with rice","i":{"tofu":600,"sweetpotatoes":900,"rice":450,"curry":500,"spinach":180}},{"id":"chickendrumroast","n":"Chicken drumstick roast dinner","cat":"Roast","e":"🍗","t":60,"d":"Roast drumsticks with potatoes, carrots and green beans","i":{"chickendrum":1200,"potatoes":1800,"carrots":450,"greenbeans":350,"gravy":60}},{"id":"porkchoproast","n":"Pork chop roast dinner","cat":"Roast","e":"🍖","t":55,"d":"Pork chops with roast potatoes, carrots and cabbage","i":{"porkchops":800,"potatoes":1800,"carrots":400,"cabbage":1,"gravy":60}},{"id":"haddocklemonroast","n":"Lemon haddock roast dinner","cat":"Roast","e":"🐟","t":45,"d":"Haddock with roast potatoes, green beans and lemon","i":{"haddock":650,"potatoes":1800,"greenbeans":400,"lemons":1}},{"id":"rootveglentilroast","n":"Root veg & lentil roast","cat":"Roast","e":"🥕","t":50,"d":"Roast potatoes, roots and lentils with gravy","i":{"potatoes":1500,"carrots":400,"parsnips":500,"greenlentils":800,"cabbage":1,"gravy":60}},{"id":"vegbeanminestrone","n":"Vegetable & bean minestrone","cat":"Vegetarian","e":"🥣","t":35,"d":"A hearty tomato, bean and pasta soup with greens","i":{"pasta":350,"cannellini":800,"courgettes":2,"carrots":350,"onions":150,"choppedtom":800,"stock":2,"spinach":180}},{"id":"lemonchickenricesoup","n":"Lemon chicken & rice soup","cat":"Chicken","e":"🍋","t":40,"d":"Warming chicken soup with vegetables and rice","i":{"chicken":600,"rice":300,"carrots":350,"leeks":250,"peas":250,"stock":2,"lemons":1}},{"id":"tomatofishbeanstew","n":"Tomato fish & butter bean stew","cat":"Fish","e":"🐟","t":35,"d":"Tender white fish with butter beans and greens","i":{"whitefish":650,"butterbeans":800,"passata":550,"spinach":200,"onions":150,"paprika":8}},{"id":"smokychickpeaskillet","n":"Smoky chickpea & spinach skillet","cat":"Vegetarian","e":"🍅","t":25,"d":"A speedy tomato-and-chickpea dinner with warm bread","i":{"chickpeas":800,"spinach":250,"choppedtom":800,"onions":180,"paprika":10,"bread":6}},{"id":"porkapplecasserole","n":"Pork & apple casserole","cat":"Pork & sausage","e":"🍎","t":60,"d":"Slow-simmered pork, apple and vegetables with mash","i":{"dicedpork":700,"apples":2,"onions":170,"carrots":450,"stock":1,"potatoes":1500,"thyme":6}},{"id":"creamyricelentils","n":"Creamy mushroom & lentil rice","cat":"Vegetarian","e":"🍄","t":40,"d":"A comforting mushroom, lentil and pea one-pot","i":{"mushrooms":350,"greenlentils":800,"rice":400,"onions":160,"stock":2,"creamcheese":200,"peas":200}},{"id":"prawnlemoncouscous","n":"Prawn & lemon couscous","cat":"Fish","e":"🍤","t":25,"d":"Bright, quick couscous with prawns and peppers","i":{"prawns":650,"couscous":450,"peppers":2,"spinach":160,"lemons":2,"onions":120}},{"id":"blackbeansweetjackets","n":"Black bean sweet potato jackets","cat":"Vegetarian","e":"🍠","t":50,"d":"Baked sweet potatoes with beans, salsa and cheese","i":{"sweetpotatoes":1800,"blackbeans":800,"salsa":250,"cheese":160,"lettuce":0.4}},{"id":"beeflentilstuffedpepper","n":"Beef & lentil stuffed peppers","cat":"Beef","e":"🫑","t":50,"d":"Colourful stuffed peppers with a savoury beef filling","i":{"beef":500,"greenlentils":500,"peppers":5,"passata":500,"onions":180,"cheese":150}},{"id":"shepherdclassic","n":"Traditional shepherd’s pie","cat":"Lamb","e":"🥧","t":55,"d":"Lamb mince in gravy under golden mash, with peas","i":{"lambmince":600,"potatoes":1400,"onions":200,"carrots":250,"peas":300,"gravy":45,"milk":100,"butter":35,"vegoil":15},"batch":true,"freeze":true,"family":true},{"id":"chickenleekpastrypie","n":"Chicken & leek pastry pie","cat":"Chicken","e":"🥧","t":55,"d":"Creamy chicken and leeks under puff pastry, with carrots and peas","i":{"chickenthigh":650,"leeks":350,"pastry":375,"milk":350,"flour":35,"butter":40,"stock":1,"carrots":400,"peas":350,"vegoil":15},"batch":true,"freeze":true,"family":true},{"id":"beefstewdumplings","n":"Beef stew & dumplings","cat":"Beef","e":"🍲","t":155,"d":"Tender beef, potatoes and carrots in gravy with fluffy dumplings","i":{"dicedbeef":650,"potatoes":900,"carrots":450,"onions":200,"stock":2,"flour":220,"bakingpowder":12,"butter":70,"vegoil":20},"batch":true,"freeze":true,"family":true},{"id":"lambhotpotclassic","n":"Lancashire-style lamb hotpot","cat":"Lamb","e":"🍲","t":125,"d":"Slow-cooked lamb and onions beneath sliced potatoes, with cabbage","i":{"lambleg":650,"potatoes":1400,"onions":250,"carrots":300,"stock":2,"flour":25,"butter":35,"cabbage":1,"vegoil":15},"batch":true,"freeze":true,"family":true},{"id":"roastporkloin","n":"Roast pork loin steaks dinner","cat":"Pork & sausage","e":"🍽️","t":55,"d":"Roast potatoes, carrots, greens and gravy","i":{"porkloin":750,"potatoes":1400,"carrots":450,"gravy":50,"vegoil":35,"kale":300},"family":true},{"id":"chickenescalopemash","n":"Homemade breaded chicken, mash & peas","cat":"Chicken","e":"🍗","t":40,"d":"Crispy chicken breast with creamy mashed potatoes and peas","i":{"chicken":750,"potatoes":1400,"peas":400,"flour":70,"eggs":2,"breadcrumbs":120,"milk":100,"butter":35,"vegoil":25},"family":true},{"id":"minceonionmash","n":"Mince, onion gravy & mash","cat":"Beef","e":"🍽️","t":35,"d":"Proper savoury beef mince with mashed potatoes and carrots","i":{"beef":600,"potatoes":1400,"onions":250,"carrots":450,"gravy":50,"milk":100,"butter":35,"vegoil":15},"batch":true,"freeze":true,"family":true},{"id":"broccolimacaroni","n":"Baked macaroni cheese & broccoli","cat":"Vegetarian","e":"🧀","t":40,"d":"Classic macaroni cheese baked until golden, with broccoli","i":{"macaroni":450,"broccoli":2,"milk":650,"cheese":300,"flour":45,"butter":45},"batch":true,"family":true},{"id":"leekpotatosoup","n":"Homemade leek & potato soup","cat":"Vegetarian","e":"🥣","t":40,"d":"Thick, comforting soup served with crusty bread rolls","i":{"leeks":450,"potatoes":900,"onions":150,"stock":2,"milk":250,"butter":30,"rolls":5},"batch":true,"freeze":true,"family":true}];
const METHODS={"curry":["Cook the rice according to the packet instructions and warm the naan near the end.","Dice the chicken and onion, then cook until the chicken is golden and cooked through.","Stir in the curry sauce and simmer gently for 8 to 10 minutes.","Serve over rice with warm naan."],"sausage":["Boil the potatoes until tender, then drain.","Cook the sausages and sliced onion until browned and cooked through.","Mash the potatoes, heat the peas and make the gravy.","Serve sausages over mash with peas and onion gravy."],"cottage":["Boil the potatoes until tender and mash.","Brown the beef with onion and carrots.","Add gravy and peas, simmer until thick, then spoon into a baking dish.","Top with mash and bake until lightly golden."],"tacos":["Brown the beef until cooked through.","Slice the peppers and lettuce and grate the cheese.","Warm the wraps and salsa.","Fill the wraps with beef, vegetables, cheese and salsa."],"fish":["Cook the fish fingers according to the packet instructions.","Cut the potatoes into chips or wedges and bake or air-fry until crisp.","Heat the peas.","Serve everything together while hot."],"pizza":["Heat the oven and cut the potatoes into wedges.","Spread passata over the wraps and top with cheese and sliced peppers.","Bake the pizzas until crisp and bubbling while the wedges cook.","Serve the pizzas with wedges."],"roast":["Roast the chicken according to its weight and pack guidance.","Roast the potatoes until crisp and golden.","Cook the carrots and broccoli while the chicken rests.","Carve the chicken and serve with vegetables and gravy."],"pasta":["Cook the pasta until just tender and drain.","Cook the chicken and onion until the chicken is cooked through.","Stir through passata and pasta, then transfer to an oven dish.","Top with cheese and bake until golden and bubbling."],"rice":["Cook the rice according to the packet instructions.","Cook the chicken and onion until the chicken is cooked through.","Add the mixed vegetables and cook until piping hot.","Stir in the rice, season and serve."],"jacket":["Bake the potatoes until crisp outside and fluffy inside.","Heat the baked beans.","Split the potatoes and fluff the centres with a fork.","Top with beans and grated cheese."],"bolognese":["Cook the spaghetti until tender.","Brown the beef with chopped onion and carrot.","Add passata and simmer until rich and thick.","Serve the sauce over spaghetti."],"meatballs":["Mix the beef with breadcrumbs and form into small meatballs.","Brown the meatballs in a large pan while the spaghetti cooks.","Add onion and passata to the meatballs and simmer until cooked through.","Serve the meatballs and sauce over spaghetti."],"beefpastabake":["Cook the pasta until just tender.","Brown the beef and onion, then stir in passata.","Mix the pasta through the beef sauce and transfer to a baking dish.","Top with cheese and bake until golden."],"chilli":["Cook the rice according to the packet instructions.","Brown the beef with onion and peppers.","Add tomatoes and kidney beans and simmer until thick.","Serve the mild chilli over rice."],"enchiladas":["Brown the beef and peppers.","Fill the wraps with beef and a little salsa, then roll them up.","Arrange in a baking dish, cover with passata and grated cheese.","Bake until bubbling and golden."],"burgers":["Shape the beef into burgers and season.","Bake or air-fry potato wedges until crisp.","Cook the burgers until thoroughly cooked and lightly toast the buns.","Build the burgers with lettuce and cheese and serve with wedges."],"stroganoff":["Cook the rice.","Brown the beef with onion and mushrooms.","Lower the heat and stir in cream cheese with a splash of water until creamy.","Serve over rice."],"mincehash":["Dice the potatoes and cook until nearly tender.","Brown the beef with onion and carrots.","Add potatoes and peas and cook until the potatoes colour at the edges.","Serve hot from the pan."],"fajitas":["Slice the chicken, peppers and onion.","Cook the chicken until nearly done, then add the vegetables.","Warm the wraps and grate the cheese.","Fill wraps with chicken, vegetables, salsa and cheese."],"pestopasta":["Cook the pasta and add peas for the final few minutes.","Cook the chicken until golden and cooked through.","Drain the pasta and stir through pesto, chicken and a splash of pasta water.","Finish with grated cheese."],"tomatochickenpasta":["Cook the pasta.","Cook the chicken, onion and peppers until the chicken is done.","Add passata and simmer briefly.","Stir through the pasta and serve."],"traychicken":["Heat the oven and chop the potatoes and vegetables.","Spread everything on a large tray and add the chicken.","Roast until the chicken is cooked and the potatoes are crisp.","Serve straight from the tray."],"chickennoodles":["Cook or soak the noodles according to the packet.","Cook the chicken until golden and cooked through.","Add the mixed vegetables and soy sauce, then toss in the noodles.","Cook for another minute and serve."],"friedrice":["Cook the rice and let it steam dry for a few minutes.","Cook the chicken and vegetables in a large pan.","Push to one side, scramble the eggs, then mix everything together.","Add rice and soy sauce and stir-fry until hot."],"chickenwraps":["Cook and slice the chicken.","Shred the lettuce and grate the cheese.","Warm the wraps briefly.","Fill with chicken, salad, cheese and a little mayo."],"chickenbacon":["Cook the pasta, adding peas near the end.","Cook the chicken and bacon until fully cooked.","Stir in cream cheese and a splash of pasta water.","Toss through the pasta and peas."],"soychicken":["Cook the rice.","Cook the chicken until golden.","Add vegetables and soy sauce and cook until hot and glossy.","Serve the chicken mixture over rice."],"chickencouscous":["Make the couscous with hot stock according to the packet.","Cook the chicken and sliced peppers until done.","Stir sweetcorn through the warm couscous.","Top with chicken and peppers and serve."],"chickenburgers":["Cut or flatten the chicken into burger-sized pieces.","Bake or air-fry the potato wedges until crisp.","Cook the chicken thoroughly and lightly toast the buns.","Build with lettuce and mayo and serve with wedges."],"bbqchicken":["Cook the chicken until fully cooked.","Stir through the BBQ sauce and warm for a minute.","Warm the wraps and prepare the lettuce and sweetcorn.","Fill the wraps and serve."],"chickenricebake":["Cook the rice until just tender.","Cook the chicken and vegetables until the chicken is cooked through.","Mix with rice and a little prepared stock in a baking dish.","Top with cheese and bake until bubbling."],"chickenpie":["Cook the chicken and mixed vegetables until the chicken is fully cooked.","Stir in cream cheese and a little prepared stock to make a thick filling.","Spoon into a pie dish and cover with pastry.","Bake until the pastry is deeply golden and crisp."],"sausagecass":["Brown the sausages in a large pan.","Add onion and carrots and cook for a few minutes.","Add tomatoes and beans and simmer until the sausages are fully cooked.","Serve as it is or with bread."],"sausagepasta":["Cook the pasta.","Slice and brown the sausages with onion until cooked through.","Add passata and simmer briefly.","Stir through the pasta and finish with cheese."],"sausagetray":["Heat the oven and chop the vegetables and potatoes.","Spread everything on a tray with the sausages.","Roast until the sausages are cooked and vegetables are caramelised.","Serve hot."],"toad":["Heat the oven and start cooking the sausages in a deep roasting tin.","Whisk flour, eggs and milk into a smooth batter.","Pour batter around the hot sausages and bake until risen and golden.","Serve with peas and gravy."],"sausagefriedrice":["Cook the rice and slice the sausages.","Cook the sausages until browned and hot through.","Add vegetables, then scramble the eggs in the pan.","Add rice and soy sauce and stir-fry until hot."],"sausagehotpot":["Brown the sausages and onion.","Stir in beans and passata and transfer to a baking dish.","Layer thinly sliced potatoes over the top.","Bake until the potatoes are tender and golden."],"porkmeatballs":["Mix pork with breadcrumbs and shape into meatballs.","Brown the meatballs while the pasta cooks.","Add onion and passata and simmer until the meatballs are cooked through.","Serve with the pasta."],"porktacos":["Brown the pork mince until cooked through.","Add sliced peppers and cook until tender.","Warm the wraps and prepare the lettuce and cheese.","Fill with pork, vegetables, salsa and cheese."],"porknoodles":["Prepare the noodles.","Brown the pork mince thoroughly.","Add vegetables and soy sauce and cook until hot.","Toss in the noodles and serve."],"gammonegg":["Cut the potatoes into chips and cook until crisp.","Cook the gammon slices or steaks until piping hot and fully cooked.","Fry or poach the eggs and heat the peas.","Serve gammon with egg, chips and peas."],"hampasta":["Cook the pasta and peas.","Warm milk and whisk in flour gradually to make a simple sauce, then melt in half the cheese.","Stir in ham, pasta and peas and transfer to a baking dish.","Top with the remaining cheese and bake until golden."],"gammonroast":["Cook the gammon according to the pack guidance.","Roast the potatoes until golden and crisp.","Cook the carrots and broccoli and prepare the gravy.","Slice the gammon and serve with the roast vegetables."],"fishpie":["Boil and mash the potatoes.","Gently cook the fish, then break into chunks.","Make a simple milk sauce, stir in peas and fish, and place in a baking dish.","Top with mash and cheese and bake until golden."],"fishtacos":["Coat the fish lightly in breadcrumbs and bake or pan-cook until done.","Shred the lettuce and warm the wraps.","Flake or slice the cooked fish.","Fill the wraps with fish, lettuce and salsa."],"tunapasta":["Cook the pasta until just tender.","Mix tuna, passata, sweetcorn and pasta together.","Transfer to a baking dish and top with cheese.","Bake until bubbling and golden."],"tunajackets":["Bake the potatoes until crisp outside and fluffy inside.","Drain the tuna and mix with mayo and sweetcorn.","Split and fluff the baked potatoes.","Pile the tuna mixture on top and serve."],"salmonrice":["Cook the rice.","Bake or pan-cook the salmon until cooked through.","Steam the broccoli and flake the salmon into large pieces.","Serve over rice with broccoli and a little soy sauce."],"tomatofish":["Cook the rice.","Cook onion and peppers until softened, then add passata.","Nestle the fish into the sauce and simmer gently until cooked through.","Serve the fish and tomato sauce over rice."],"fishwraps":["Cook the fish fingers until crisp and hot.","Warm the wraps and prepare the lettuce and sweetcorn.","Add fish fingers to each wrap.","Finish with lettuce, sweetcorn and a little mayo."],"chickpeacurry":["Cook the rice and warm the naan.","Cook the onion until soft, then stir in curry sauce.","Add chickpeas and spinach and simmer until hot and the spinach wilts.","Serve with rice and naan."],"lentilbolo":["Cook the spaghetti.","Cook onion and carrot until softened.","Add lentils, passata and prepared stock and simmer until the lentils are tender.","Serve over spaghetti."],"vegpastabake":["Cook the pasta until just tender.","Heat the mixed vegetables and stir through passata.","Mix with pasta and transfer to a baking dish.","Top with cheese and bake until bubbling."],"eggfriedrice":["Cook the rice and allow excess steam to escape.","Cook the vegetables in a large pan.","Push them aside and scramble the eggs.","Add rice and soy sauce and stir-fry until piping hot."],"omelette":["Cut the potatoes into wedges and bake or air-fry until crisp.","Whisk the eggs and grate the cheese.","Cook large omelettes in batches, adding cheese before folding.","Heat the peas and serve with wedges."],"beanwraps":["Heat the beans and sweetcorn.","Warm the wraps and grate the cheese.","Spoon beans into each wrap and add salsa and cheese.","Fold and serve, or toast briefly in a dry pan."],"chickpeacouscous":["Prepare the couscous with hot stock.","Cook the sliced peppers until just tender.","Warm the chickpeas and sweetcorn.","Mix everything together and serve."],"vegnoodles":["Prepare the noodles.","Cook the vegetables in a large pan until hot.","Scramble the eggs into the vegetables.","Add noodles and soy sauce and toss together."],"maccheese":["Cook the pasta and broccoli until just tender.","Warm the milk and whisk in flour gradually until thickened.","Stir in most of the cheese, then mix with pasta and broccoli.","Top with remaining cheese and bake or grill until golden."],"tomatocheesepasta":["Cook the pasta.","Cook the onion until soft, then add passata.","Simmer for a few minutes and stir in half the cheese.","Toss with pasta and finish with the remaining cheese."],"beanpotatobake":["Part-cook the sliced potatoes until just tender.","Cook the onion and stir through the beans.","Spoon into a baking dish and layer potatoes over the top.","Add cheese and bake until golden and bubbling."],"broccolipasta":["Cook the pasta and broccoli.","Warm milk and whisk in flour until thickened.","Melt in most of the cheese and stir through pasta and broccoli.","Finish with the remaining cheese and serve."],"breakfastdinner":["Heat the beans and toast the bread.","Cook the eggs however your household likes them.","Grate a little cheese if using.","Serve eggs, beans and toast together."],"roastchickenleft":["Roast or pan-cook the potatoes until golden.","Cook the chicken thoroughly.","Cook the carrots and broccoli and prepare gravy.","Serve everything together as an easy roast bowl."],"chickenhotpot":["Cook the chicken and vegetables until the chicken is sealed.","Add prepared stock and transfer to a baking dish.","Layer thinly sliced potatoes over the top.","Bake until the potatoes are tender and browned."],"chickenalfredo":["Cook the pasta until just tender, then drain.","Cook the chicken until cooked through and lightly golden.","Add cream cheese, peas and a splash of pasta water and simmer until heated through.","Toss with the pasta and serve."],"chickenmushroom":["Cook the pasta until just tender, then drain.","Cook the chicken with the onion and mushrooms until the chicken is cooked through and the vegetables are softened.","Add cream cheese and a splash of water and simmer until heated through.","Toss with the pasta and serve."],"chickentomatobake":["Prepare the cooked rice and chicken and transfer it to a baking dish.","Add the remaining filling ingredients and mix well.","Finish with grated cheese.","Bake until piping hot and golden on top."],"chickensweetcornpasta":["Cook the pasta until just tender, then drain.","Cook the chicken until cooked through and lightly golden.","Add sweetcorn and cream cheese and simmer until heated through.","Toss with the pasta and serve."],"chickenbroccoli":["Boil the potatoes until tender and cook the broccoli until just soft.","Cook the chicken thoroughly, then place it in a baking dish with the broccoli.","Make a simple cheese sauce with milk, flour and cheese and pour it over the chicken.","Serve with the potatoes once the bake is bubbling and golden."],"chickenbeanwraps":["Cook the chicken and beans until fully cooked and piping hot.","Prepare the cheese and salsa.","Warm the wraps briefly so they are soft and flexible.","Fill, fold and serve."],"chickenmushroomrice":["Cook the rice according to the packet instructions.","Cook the chicken with the onion and mushrooms until the chicken is cooked through and the vegetables are softened.","Stir through a little prepared stock.","Spoon over the rice and serve."],"chickenpea_pasta":["Cook the pasta until just tender, then drain.","Cook the chicken until cooked through and lightly golden.","Add peas, cheese and a splash of pasta water and simmer until heated through.","Toss with the pasta and serve."],"chickencouscous2":["Prepare the couscous with hot stock according to the packet.","Cook the chicken and peppers until the chicken is fully cooked.","Stir in the chopped tomatoes and simmer for a few minutes.","Spoon the chicken mixture over the couscous and serve."],"chickenpizzawraps":["Cook and slice the chicken.","Spread passata over the wraps and top with chicken, peppers and cheese.","Fold or leave open and place on a baking tray.","Bake until crisp at the edges and the cheese is bubbling."],"chickennuggetstyle":["Cut the chicken into bite-sized pieces and coat in beaten egg and breadcrumbs.","Cut the potatoes into wedges and start them cooking in the oven or air fryer.","Bake or air-fry the chicken until crisp outside and fully cooked inside.","Heat the peas and serve with the chicken bites and wedges."],"chickenbbqrice":["Cook the rice according to the packet instructions.","Cook the chicken with the peppers until the chicken is cooked through and the peppers soften.","Stir in BBQ sauce and sweetcorn.","Spoon over the rice and serve."],"chickencheesewrap":["Cook the chicken until fully cooked and piping hot.","Prepare the lettuce, cheese and mayo.","Warm the wraps briefly so they are soft and flexible.","Fill, fold and serve."],"chickenvegsoup":["Dice the chicken and carrots into small pieces.","Cook the chicken until sealed, then add the vegetables and prepared stock.","Simmer until the chicken is fully cooked and the vegetables are tender.","Serve in bowls with bread on the side."],"chickenpotatocurry":["Cook the rice according to the packet instructions.","Cook the chicken and onion until the chicken is lightly golden.","Add diced potatoes and curry sauce and simmer until the potatoes are tender.","Serve the curry over rice."],"chickenham_bake":["Cook the pasta and chicken until the chicken is fully cooked.","Make a simple white sauce with milk and flour, then stir in half the cheese.","Mix pasta, chicken and ham with the sauce in a baking dish.","Top with the remaining cheese and bake until golden."],"beefcottagepots":["Prepare the browned beef, onion and carrots with gravy and transfer it to a baking dish.","Add the remaining filling ingredients and mix well.","Finish with thinly sliced potatoes and cheese.","Bake until piping hot and golden on top."],"beefrice":["Cook the rice according to the packet instructions.","Brown the beef mince thoroughly until cooked through.","Stir in the vegetables and soy sauce.","Spoon over the rice and serve."],"beefnoodles":["Prepare the noodles according to the packet.","Brown the beef mince thoroughly.","Add the vegetables and soy sauce and cook until piping hot.","Toss through the noodles and serve."],"beefbeanrice":["Cook the rice according to the packet instructions.","Brown the beef, then cook with the peppers until softened.","Stir in the beans and tomatoes and simmer.","Spoon over the rice and serve."],"beefwrapbake":["Brown the beef and onion thoroughly.","Fill and roll the wraps with the beef mixture.","Arrange in a baking dish, cover with passata and grated cheese.","Bake until bubbling and golden."],"beefmushroompasta":["Cook the pasta until just tender, then drain.","Brown the beef with the onion and mushrooms until the beef is cooked through.","Add cream cheese and a splash of pasta water and simmer until heated through.","Toss with the pasta and serve."],"beeftomatorice":["Cook the rice according to the packet instructions.","Brown the beef with the onion and peppers until the beef is cooked through and the vegetables soften.","Add the passata and simmer until thick.","Spoon over the rice and serve."],"beefcheesypasta":["Cook the pasta until just tender, then drain.","Brown the beef mince thoroughly until cooked through.","Add passata and half the cheese and simmer until heated through.","Toss with the pasta and serve."],"beefpotatoonepan":["Dice and part-boil the potatoes.","Brown the beef and onion in a large pan.","Add potatoes, vegetables and a little prepared stock and cook until tender.","Serve once the liquid has reduced and everything is piping hot."],"beefquesadilla":["Brown the beef and peppers until fully cooked.","Spread beef, cheese and a little salsa over half of each wrap.","Fold the wraps and toast in a dry frying pan until crisp.","Cut into wedges and serve."],"beefmeatballrice":["Mix beef with breadcrumbs and shape into meatballs.","Brown the meatballs while the rice cooks.","Add onion and passata and simmer until the meatballs are fully cooked.","Serve the tomato meatballs over rice."],"beefshepherdwraps":["Boil and mash the potatoes.","Brown the beef, add gravy and peas and simmer until thick.","Fill wraps with a thin layer of mash and the beef mixture.","Fold and toast until lightly crisp."],"beefburgerbowl":["Shape the beef into small patties or cook as seasoned mince.","Bake or air-fry the potato wedges until crisp.","Prepare lettuce, cheese and salsa.","Build bowls with wedges, beef and the fresh toppings."],"sausagebeanpasta":["Cook the pasta until just tender, then drain.","Cook the sliced sausages with the onion until the sausages are cooked through and browned.","Add beans and passata and simmer until heated through.","Toss with the pasta and serve."],"sausagecheesybake":["Prepare the cooked pasta, sliced sausages and passata and transfer it to a baking dish.","Add the remaining filling ingredients and mix well.","Finish with grated cheese.","Bake until piping hot and golden on top."],"sausagecurry":["Cook the rice.","Brown the sausages and onion until the sausages are cooked through.","Add curry sauce and peas and simmer gently.","Slice the sausages if preferred and serve over rice."],"sausagenoodles":["Prepare the noodles.","Slice and brown the sausages until fully cooked.","Add the vegetables and soy sauce and cook until hot.","Toss with the noodles and serve."],"sausagewraps":["Cook the sausages and slice them until fully cooked and piping hot.","Prepare the lettuce, cheese and salsa.","Warm the wraps briefly so they are soft and flexible.","Fill, fold and serve."],"sausagepotatohash":["Dice and part-boil the potatoes.","Slice and brown the sausages with onion and peppers.","Add the potatoes and peas and cook until the potatoes are golden.","Serve hot from the pan."],"porkfriedrice":["Cook the rice and allow excess steam to escape.","Brown the pork mince thoroughly with the vegetables.","Push to one side and scramble the eggs.","Add rice and soy sauce and stir-fry until piping hot."],"porkpasta":["Cook the pasta until just tender, then drain.","Cook the pork with the onion until the pork is cooked through and the onion softens.","Add passata and simmer until heated through.","Toss with the pasta and serve."],"porkrice":["Cook the rice according to the packet instructions.","Brown the pork mince until cooked through.","Stir through the vegetables and soy sauce.","Spoon over the rice and serve."],"porkbeanwrap":["Cook the pork and beans until fully cooked and piping hot.","Prepare the salsa and grated cheese.","Warm the wraps briefly so they are soft and flexible.","Fill, fold and serve."],"baconpeapasta":["Cook the pasta until just tender, then drain.","Cook the bacon until cooked through and crisp at the edges.","Add peas and cream cheese and simmer until heated through.","Toss with the pasta and serve."],"baconcheeserice":["Cook the rice according to the packet instructions.","Cook the bacon until cooked through and lightly crisp.","Stir through the vegetables and cheese.","Spoon over the rice and serve."],"hamfriedrice":["Cook the rice and let it steam dry.","Heat the ham and vegetables in a large pan.","Push aside and scramble the eggs.","Add rice and soy sauce, toss until hot and serve."],"tunapasta2":["Cook the pasta until just tender, then drain.","Heat the peas until piping hot.","Add tuna and cream cheese and simmer until heated through.","Toss with the pasta and serve."],"tunatomatopasta":["Cook the pasta until just tender, then drain.","Heat the sweetcorn until piping hot.","Add tuna and passata and simmer until heated through.","Toss with the pasta and serve."],"tunarice":["Cook the rice and allow it to cool slightly.","Drain the tuna and warm the sweetcorn.","Mix tuna and sweetcorn with a small amount of mayo.","Serve over the warm rice."],"fishrice":["Cook the rice.","Coat the fish in beaten egg and breadcrumbs.","Bake or pan-cook until crisp and cooked through, and heat the vegetables.","Serve the fish with rice and vegetables."],"fishwedges":["Cut the potatoes into wedges and start them cooking.","Coat the fish in egg and breadcrumbs.","Bake the fish until crisp and cooked through.","Heat the peas and serve with the wedges."],"salmonpasta":["Cook the pasta and peas.","Bake or pan-cook the salmon until cooked through.","Flake the salmon and stir it through cream cheese with a splash of pasta water.","Toss with the pasta and peas and serve."],"salmontomato":["Cook the pasta.","Cook the salmon until just done, then flake into large pieces.","Warm the passata and wilt in the spinach.","Fold through the pasta and salmon and serve."],"salmonpotatoes":["Heat the oven and cut the potatoes into small roasting pieces.","Roast the potatoes until nearly tender.","Add the salmon and broccoli and continue cooking until the salmon is done.","Serve straight from the tray."],"tunawraps":["Drain the tuna and sweetcorn.","Mix them with mayonnaise.","Warm the wraps and shred the lettuce.","Fill, fold and serve."],"fishfingerbuns":["Cook the fish fingers until crisp and hot.","Bake or air-fry the potato wedges.","Prepare the buns with lettuce and a little mayo.","Add fish fingers to the buns and serve with wedges."],"fishpasta":["Cook the pasta.","Cook the onion and fish gently until the fish flakes easily.","Add passata and simmer for a few minutes.","Fold through the pasta and serve."],"tunaquesadilla":["Drain the tuna and sweetcorn and grate the cheese.","Spread the filling over half of each wrap.","Fold and toast in a dry frying pan until crisp and the cheese melts.","Cut into wedges and serve."],"salmonfriedrice":["Cook the rice and salmon separately.","Cook the vegetables in a large pan and scramble in the eggs.","Flake in the salmon, then add the rice and soy sauce.","Toss gently until everything is piping hot."],"lentilcurry":["Cook the rice.","Cook the onion until soft and stir in the curry sauce.","Add lentils and enough water to cook them until tender, then wilt in the spinach.","Serve the curry over rice."],"beanrice":["Cook the rice according to the packet instructions.","Cook the onion and peppers until softened and lightly coloured.","Add the beans and tomatoes and simmer.","Spoon over the rice and serve."],"chickpearice":["Cook the rice according to the packet instructions.","Cook the vegetables until tender and lightly coloured.","Add chickpeas and tomatoes and simmer.","Spoon over the rice and serve."],"lentilpasta":["Cook the pasta.","Cook the onion and carrot until soft.","Add lentils, passata and water and simmer until the lentils are tender.","Toss with the pasta and serve."],"cheesebeanquesadilla":["Heat the beans and grate the cheese.","Spread beans, cheese and salsa over half of each wrap.","Fold and toast in a dry pan until crisp.","Cut into wedges and serve."],"chickpeawraps":["Drain the chickpeas and sweetcorn.","Lightly crush some of the chickpeas and mix with mayo.","Warm the wraps and shred the lettuce.","Fill with chickpeas, sweetcorn and lettuce."],"vegtraybake":["Heat the oven and chop the vegetables into similar-sized pieces.","Roast until tender and caramelised at the edges.","Prepare the couscous with hot stock.","Spoon the roasted vegetables over the couscous."],"mushroompasta":["Cook the pasta until just tender, then drain.","Cook the mushrooms and onion until softened and golden.","Add cream cheese and a little grated cheese and simmer until heated through.","Toss with the pasta and serve."],"mushroomrice":["Cook the rice according to the packet instructions.","Cook the mushrooms and onion until softened and golden.","Stir in peas and a little prepared stock.","Spoon over the rice and serve."],"broccolirice":["Cook the rice and broccoli.","Warm the milk gently and melt in most of the cheese.","Stir the broccoli and rice through the cheese sauce.","Finish with the remaining cheese and serve."],"vegcouscous":["Prepare the couscous with hot stock.","Cook the mixed vegetables until piping hot.","Warm the chickpeas and fold everything together.","Fluff with a fork and serve."],"beanpasta":["Cook the pasta until just tender, then drain.","Heat the beans until piping hot.","Add passata and half the cheese and simmer until heated through.","Toss with the pasta and serve."],"spinachpasta":["Cook the pasta until just tender, then drain.","Cook the spinach until wilted.","Add cream cheese and grated cheese and simmer until heated through.","Toss with the pasta and serve."],"tomatorice":["Cook the rice according to the packet instructions.","Cook the onion and vegetables until softened and lightly coloured.","Add the tomatoes and simmer.","Spoon over the rice and serve."],"eggjacket":["Bake the potatoes until crisp outside and fluffy inside.","Boil the eggs until firm, cool and chop them.","Mix the eggs with mayo and sweetcorn.","Split the potatoes and spoon the filling on top."],"cheesepotatopie":["Boil the potatoes until tender and mash with a little milk.","Stir through most of the cheese and the peas.","Spoon into a baking dish and smooth the top.","Add the remaining cheese and bake until golden."],"vegpizza":["Heat the oven and slice the vegetables.","Spread passata over the wraps.","Top with peppers, mushrooms and cheese.","Bake until the bases are crisp and the cheese is bubbling."],"beanwedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Heat the beans.","Pile the wedges into bowls and spoon over the beans.","Top with grated cheese and serve."],"lentilpie":["Boil and mash the potatoes.","Cook onion and carrots, then add lentils and prepared stock and simmer until tender.","Stir in the peas and spoon into a baking dish.","Top with mash and bake until golden."],"chickpeapasta":["Cook the pasta until just tender, then drain.","Heat the chickpeas until piping hot.","Add passata and spinach and simmer until heated through.","Toss with the pasta and serve."],"roastgammon2":["Cook the gammon according to the pack guidance.","Boil and mash the potatoes.","Cook the carrots and peas and make the gravy.","Slice the gammon and serve with mash, vegetables and gravy."],"chickenroasttray":["Heat the oven and chop the vegetables and potatoes into similar-sized pieces.","Spread everything on a large tray and add the chicken pieces.","Roast until the chicken is cooked through and the vegetables are golden.","Serve straight from the tray."],"sausageroast":["Roast the potatoes until golden.","Add the sausages and cook until fully cooked and browned.","Cook the carrots and broccoli and prepare the gravy.","Serve everything together as an easy roast-style dinner."],"chickenpie2":["Boil and mash the potatoes.","Cook the chicken and vegetables until the chicken is fully cooked.","Add a little prepared stock and transfer to a baking dish.","Top with mash and cheese and bake until golden."],"beefpotpie":["Brown the beef and onion thoroughly.","Add vegetables and gravy and simmer until thick.","Transfer to a pie dish and cover with pastry.","Bake until the pastry is crisp and deeply golden."],"sausagepie":["Boil and mash the potatoes.","Cook and slice the sausages, then stir through the beans.","Transfer to a baking dish and cover with mash.","Top with cheese and bake until golden."],"roastfish":["Roast the potatoes until nearly golden.","Add the fish to the oven and cook until it flakes easily.","Cook the carrots and broccoli and prepare the gravy.","Serve together as a lighter roast-style dinner."],"vegroast":["Roast the potatoes and carrots until nearly tender.","Add the broccoli and peppers and continue roasting.","Sprinkle cheese over the potatoes for the final few minutes.","Serve with gravy."],"hamcheesepie":["Boil and mash the potatoes with a little milk.","Warm the ham and peas and place them in a baking dish.","Cover with mash and scatter over the cheese.","Bake until piping hot and golden."],"tofuteriyakirice":["Cook the rice according to the packet instructions.","Pat the tofu dry, cube it and cook until golden at the edges.","Add the vegetables and teriyaki sauce and cook until piping hot.","Spoon over the rice and serve."],"tofuvegnoodles":["Prepare the noodles according to the packet instructions.","Cube the tofu and cook until golden.","Add the vegetables and soy sauce, then toss in the noodles.","Cook for another minute and serve."],"tofuncurry":["Cook the rice.","Cube and brown the tofu with the onion.","Add the curry sauce and spinach and simmer until hot.","Serve over rice."],"tempehrice":["Cook the rice.","Slice or cube the tempeh and brown it in a large pan.","Add the vegetables and soy sauce and cook until hot.","Serve over the rice."],"tempehwraps":["Brown the sliced tempeh until hot and lightly crisp.","Slice the peppers and prepare the lettuce.","Warm the wraps.","Fill with tempeh, salad and salsa."],"falafelbowls":["Cook the rice.","Heat the falafel according to the pack instructions.","Prepare the lettuce and cucumber.","Build bowls with rice, falafel, salad and hummus."],"falafelwraps":["Heat the falafel according to the pack instructions.","Prepare the lettuce and cucumber.","Warm the wraps.","Spread with hummus, add falafel and salad, then roll."],"blackbeantacos":["Warm the black beans with the peppers.","Prepare the lettuce and salsa.","Warm the wraps.","Fill with beans, peppers, salsa and lettuce."],"blackbeanrice":["Cook the rice.","Cook the peppers, then add black beans, sweetcorn and tomatoes.","Simmer until thick and piping hot.","Serve over the rice."],"mixedbeanchilli":["Cook the rice.","Cook the onion and peppers until softened.","Add the beans and tomatoes and simmer until rich and thick.","Serve with the rice."],"lentilshepherd":["Boil and mash the potatoes.","Cook the onion and carrots, then add lentils and prepared gravy.","Stir in the peas and spoon into a baking dish.","Top with mash and bake until golden."],"puytray":["Heat the oven and chop the vegetables.","Roast the potatoes, carrots, peppers and onion until tender.","Warm the Puy lentils.","Spoon the lentils into bowls and top with the roasted vegetables."],"cannellinipasta":["Cook the pasta.","Cook the onion until soft, then add cannellini beans and passata.","Wilt in the spinach and simmer until hot.","Toss with the pasta and serve."],"butterbeancurry":["Cook the rice.","Cook the onion until soft, then add butter beans and curry sauce.","Wilt in the spinach and simmer until piping hot.","Serve over the rice."],"edamamefriedrice":["Cook the rice and allow it to steam dry briefly.","Cook the vegetables and edamame in a large pan.","Add the rice and soy sauce.","Stir-fry until everything is piping hot."],"halloumibowls":["Cook the rice.","Slice and cook the halloumi until golden on both sides.","Warm the chickpeas and vegetables.","Build bowls with rice, chickpeas, vegetables and halloumi."],"halloumiwraps":["Slice and cook the halloumi until golden.","Prepare the lettuce and cucumber.","Warm the wraps.","Fill with halloumi, salad and salsa."],"eggbeanrice":["Cook the rice.","Warm the beans and vegetables in a large pan.","Scramble the eggs into the pan until cooked.","Add soy sauce and serve over rice."],"eggchickpeacurry":["Cook the rice and boil the eggs until firm.","Warm the chickpeas in the curry sauce and wilt in the spinach.","Peel and halve the eggs.","Serve the curry over rice topped with egg."],"tofupeanutrice":["Cook the rice.","Cube the tofu and cook until golden, then add the vegetables.","Stir peanut butter with soy sauce and a splash of hot water, then add to the pan.","Serve the glazed tofu and vegetables over rice."],"chickenkorma2":["Cook the rice according to the packet instructions.","Dice the chicken and cook until golden and fully cooked through.","Stir in the korma sauce and peas and simmer until piping hot.","Serve the mild chicken korma over rice."],"chickentikkabowls":["Cook the rice.","Cook the chicken until fully cooked through, then stir in the tikka sauce and simmer.","Slice the cucumber and stir a little natural yoghurt until smooth.","Build bowls with rice, tikka chicken, cucumber and yoghurt."],"chickenlemonrice":["Cook the rice and green beans.","Cook the chicken until golden and fully cooked through.","Add thyme and a squeeze of lemon and toss for another minute.","Serve the chicken with rice and green beans."],"chickenwedgescorn":["Cut the potatoes into wedges, season with paprika and bake or air-fry until crisp.","Cook the chicken until fully cooked through and golden.","Cook the corn on the cob until tender.","Serve the chicken with homemade wedges and corn."],"chickenleekmashpie":["Boil the potatoes until tender and mash.","Cook the chicken, leeks and carrots until the chicken is fully cooked and the vegetables are soft.","Stir in prepared stock and cream cheese, then spoon into a baking dish.","Top with mash and bake until piping hot and golden."],"chickenmeatballrice":["Cook the rice.","Mix the chicken mince with breadcrumbs and egg, shape into small meatballs and cook until browned and fully cooked through.","Add the passata and simmer until the sauce is hot and thickened.","Serve the chicken meatballs over rice."],"chickenpolenta":["Prepare the polenta according to the packet instructions.","Cook the chicken until fully cooked through, then add the courgettes.","Pour in the passata and simmer until the courgettes are tender.","Spoon the tomato chicken over the polenta."],"chickenquinoatray":["Cook the quinoa according to the packet instructions.","Chop the vegetables and spread them on a tray with the chicken.","Roast until the chicken is fully cooked and the vegetables are tender and golden.","Serve the roast chicken and vegetables over quinoa."],"chickencorntacos":["Cook the chicken until fully cooked through and slice it.","Warm the sweetcorn and tortillas.","Shred the lettuce.","Fill the corn tortillas with chicken, sweetcorn, lettuce and salsa."],"chickengravyMash":["Boil the potatoes and carrots until tender, then mash the potatoes.","Cook the chicken until fully cooked through.","Cook the peas and prepare the gravy.","Serve the chicken with mash, carrots, peas and gravy."],"beefstewmash":["Brown the diced beef thoroughly in a large pan.","Add the carrots and leeks with prepared stock and simmer gently until the beef is tender.","Boil the potatoes and mash until smooth.","Serve the beef stew with mash."],"beeflasagne2":["Brown the beef thoroughly, add the passata and simmer.","Make a simple white sauce with milk and flour.","Layer beef sauce, lasagne sheets and white sauce in a baking dish.","Top with cheese and bake until bubbling and golden."],"meatloafmash":["Mix the beef with breadcrumbs and eggs and shape into a loaf in a baking dish.","Bake until the centre is fully cooked through.","Boil and mash the potatoes and cook the peas.","Slice the meatloaf and serve with mash and peas."],"steakwedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the green beans until tender.","Cook the steak strips in a hot pan to your preferred doneness.","Serve the steak with homemade wedges and green beans."],"chillijackets2":["Bake the potatoes until crisp outside and fluffy inside.","Brown the beef thoroughly with the peppers.","Add kidney beans and tomatoes and simmer until thick and piping hot.","Split the jackets and spoon the chilli over the top."],"beefpolenta":["Prepare the polenta according to the packet instructions.","Brown the beef thoroughly with the carrots.","Add the passata and simmer until the carrots are tender and the sauce has thickened.","Spoon the beef mixture over the polenta."],"beeftacobowl":["Cook the rice.","Brown the beef thoroughly, then warm through the black beans and sweetcorn.","Shred the lettuce.","Build bowls with rice, beef and beans, sweetcorn, salsa and lettuce."],"beefsweetpotatohash":["Dice the sweet potatoes and cook until almost tender.","Brown the beef thoroughly in a large pan.","Add the peppers, peas and sweet potato and cook until everything is tender and piping hot.","Serve straight from the pan."],"porkchopsmash":["Boil and mash the potatoes.","Cook the pork chops until browned and fully cooked through.","Cook the green beans and prepare the gravy.","Serve the pork chops with mash, beans and gravy."],"porkapplewedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the pork loin steaks until browned and fully cooked through.","Finely shred the cabbage and apple and mix with mayonnaise.","Serve the pork with homemade wedges and apple slaw."],"porkpepperrice":["Cook the rice.","Cook the diced pork until browned and fully cooked through.","Add the peppers, sweetcorn and paprika and cook until tender.","Serve the pork and vegetables over rice."],"bbqporkwedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the pork until fully cooked through, then stir through the BBQ sauce.","Cook the corn on the cob until tender.","Serve the BBQ pork with homemade wedges and corn."],"porkburgerswedges":["Shape the pork mince into burgers and cook until fully cooked through.","Cut the potatoes into wedges and bake or air-fry until crisp.","Warm the buns and prepare the lettuce.","Build the burgers and serve with homemade wedges."],"sausagechipsbeans2":["Cut the potatoes into chips and bake or air-fry until crisp and golden.","Cook the sausages until browned and fully cooked through.","Heat the baked beans until piping hot.","Serve the sausages with homemade chips and beans."],"baconeggskillet":["Dice the potatoes and cook until tender and crisp at the edges.","Add the bacon and cook until done.","Stir in the peas, then make spaces in the pan and add the eggs.","Cook until the eggs are set to your liking and serve."],"gammonpineapplerice":["Cook the rice.","Cook the gammon until fully cooked through and slice it.","Warm the pineapple and peas in the pan for a few minutes.","Serve the gammon, pineapple and peas over rice."],"codchipspeas2":["Cut the potatoes into chips and bake or air-fry until crisp and golden.","Bake or pan-cook the cod until it flakes easily and is cooked through.","Cook the peas and cut the lemon into wedges.","Serve the cod with homemade chips, peas and lemon."],"salmonwedgesbeans":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the salmon until it flakes easily and is cooked through.","Cook the green beans until tender.","Serve with lemon and homemade wedges."],"tunafishcakeshome":["Boil the potatoes until tender, mash and cool slightly.","Mix with drained tuna and egg, shape into cakes and coat lightly in breadcrumbs.","Cook until crisp outside and piping hot through the centre.","Serve with peas."],"prawntomatorice":["Cook the rice.","Cook the peppers until softened, then add the tomatoes and spinach.","Add the cooked prawns and heat until piping hot without overcooking them.","Serve over rice."],"mackerelpotatosalad":["Boil the potatoes until tender and cook the green beans.","Warm the mackerel according to the pack guidance if needed.","Toss the potatoes and beans with chopped tomatoes and lemon juice.","Serve the mackerel with the warm potato salad."],"sardinetomatopasta":["Cook the pasta until just tender and drain.","Warm the passata and wilt in the spinach.","Flake in the sardines and heat gently.","Toss with the pasta and serve."],"pollockpotatotray":["Heat the oven and chop the potatoes and carrots into similar-sized pieces.","Roast until nearly tender, then add the pollock and green beans.","Continue cooking until the fish flakes easily and the vegetables are tender.","Serve straight from the tray."],"salmonquinoa":["Cook the quinoa.","Roast or pan-cook the courgettes and peppers until tender.","Cook the salmon until it flakes easily and is cooked through.","Serve the salmon and vegetables over quinoa with lemon."],"veggieburgerswedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the vegetable burgers according to the pack instructions.","Warm the buns and prepare the lettuce.","Build the burgers and serve with homemade wedges."],"vegansausagemash":["Boil and mash the potatoes.","Cook the vegan sausages according to the pack instructions.","Cook the peas and prepare the gravy.","Serve the sausages with mash, peas and gravy."],"sweetpotatochickpeacurry2":["Cook the rice.","Dice the sweet potatoes and simmer with coconut milk and curry powder until tender.","Add the chickpeas and spinach and cook until piping hot.","Serve the curry over rice."],"lentildhal2":["Cook the rice.","Simmer the lentils with coconut milk, curry powder and enough water to soften them.","Stir in the spinach and cook until wilted.","Serve the dhal with rice."],"butterbeanpotstew":["Dice the potatoes and carrots and simmer in the tomatoes until tender.","Add the butter beans and cook until piping hot.","Stir in the spinach and allow it to wilt.","Serve the stew in bowls."],"cauliflowercheeseroast":["Roast the potatoes until crisp and golden.","Cook the cauliflower until just tender.","Make a simple cheese sauce with milk, flour and cheddar and pour over the cauliflower.","Bake until bubbling and serve with the roast potatoes."],"eggchipspeas2":["Cut the potatoes into chips and bake or air-fry until crisp and golden.","Cook the peas until tender.","Fry or poach the eggs to your liking.","Serve the eggs with homemade chips and peas."],"vegfrittatawedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Cook the peppers and spinach until softened.","Pour over beaten eggs and cook gently until mostly set, then finish under the grill or in the oven.","Slice the frittata and serve with homemade wedges."],"falafelwedges2":["Cut the potatoes into wedges and bake or air-fry until crisp.","Heat the falafel according to the pack instructions.","Prepare the lettuce and cucumber.","Serve the falafel with homemade wedges, hummus and salad."],"blackbeanloadedwedges":["Cut the potatoes into wedges and bake or air-fry until crisp.","Warm the black beans and sweetcorn until piping hot.","Pile the beans over the wedges and add salsa.","Top with sliced avocado and serve."],"mushroomstroganoff2":["Cook the rice.","Cook the mushrooms until golden and their liquid has reduced.","Stir in cream cheese, paprika and peas and heat gently until smooth and piping hot.","Serve the mushroom stroganoff over rice."],"tofusweetpotatocurry":["Cook the rice.","Cube the tofu and cook until golden at the edges.","Add diced sweet potato and curry sauce and simmer until the sweet potato is tender.","Stir in the spinach and serve over rice."],"chickendrumroast":["Roast the potatoes and carrots until they begin to colour.","Add the chicken drumsticks and roast until fully cooked through.","Cook the green beans and prepare the gravy.","Serve everything together as a family roast."],"porkchoproast":["Roast the potatoes and carrots until golden and tender.","Cook the pork chops until browned and fully cooked through.","Cook the cabbage and prepare the gravy.","Serve the pork with roast potatoes, vegetables and gravy."],"haddocklemonroast":["Roast the potatoes until crisp and golden.","Cook the haddock until it flakes easily and is cooked through.","Cook the green beans and cut the lemon into wedges.","Serve the haddock with roast potatoes, beans and lemon."],"rootveglentilroast":["Roast the potatoes, carrots and parsnips until golden and tender.","Warm the green lentils until piping hot.","Cook the cabbage and prepare the gravy.","Serve the lentils with the roast vegetables and gravy."],"vegbeanminestrone":["Finely chop the onion, carrots and courgettes, then soften them in a large saucepan with a little oil.","Add chopped tomatoes and prepared stock; bring to a simmer and cook until the carrots start to soften.","Add pasta and cook following the packet timings, stirring so it does not stick.","Stir in drained cannellini beans and spinach; heat until everything is piping hot and the pasta is tender.","Serve as a thick soup. Check the stock and pasta labels against your household's dietary needs."],"lemonchickenricesoup":["Slice the leeks and carrots, then soften them gently in a large saucepan.","Add chicken pieces and prepared stock; simmer until the chicken is cooked all the way through.","Stir in the rice and simmer following the packet timing, adding stock or water if needed.","Add peas for the final few minutes, then finish with lemon juice.","Serve piping hot; cool and refrigerate any rice leftovers promptly."],"tomatofishbeanstew":["Gently soften the chopped onion in a deep pan with a little oil.","Stir in passata and paprika, then simmer for 10 minutes.","Add drained butter beans and stir until hot.","Nestle the white fish into the sauce, cover and simmer gently until the fish is fully cooked and flakes easily.","Stir in spinach until wilted, and serve hot. Check fish for bones before serving to children."],"smokychickpeaskillet":["Chop and gently fry the onion until soft.","Add paprika and chopped tomatoes and simmer for 8 to 10 minutes.","Drain and rinse the chickpeas, then stir them in and heat until piping hot.","Add the spinach and cook until wilted.","Serve in bowls with warmed bread, checking bread ingredients for dietary restrictions."],"porkapplecasserole":["Brown the diced pork in a deep pan, then add chopped onion and carrots.","Dice the apples, removing cores, and stir them into the pan with thyme.","Pour in prepared stock, cover and simmer gently until the pork is thoroughly cooked and tender, following the pack guidance.","Meanwhile boil the potatoes until tender and mash them.","Serve the pork casserole over mashed potatoes, checking that the meat is fully cooked before serving."],"creamyricelentils":["Cook the rice according to the packet instructions.","Soften chopped onion and sliced mushrooms in a deep frying pan.","Add drained, ready-to-eat green lentils with a splash of prepared stock and cook until hot.","Stir in peas and cream cheese, adding more stock to loosen the sauce.","Fold in the cooked rice, heat everything until piping hot, and serve. Cool leftover rice promptly."],"prawnlemoncouscous":["Prepare the couscous using hot water or stock as instructed on the packet.","Soften chopped onions and sliced peppers in a large pan.","Add the prawns and cook completely following the pack instructions; raw prawns must be fully cooked.","Stir in spinach until wilted, then add lemon juice.","Fluff the couscous and serve topped with the prawn mixture. Check for shellfish allergies."],"blackbeansweetjackets":["Heat the oven and prick the sweet potatoes, then bake until completely tender (size will affect the cooking time).","Drain and rinse the black beans; warm them in a saucepan with salsa until piping hot.","Shred and wash the lettuce and grate the cheese.","Split the cooked sweet potatoes, then spoon over the warm beans and cheese.","Serve with lettuce on the side and check packaged salsa for any dietary restrictions."],"beeflentilstuffedpepper":["Heat the oven and halve and deseed the peppers. Arrange them cut-side up in a baking dish.","Brown the beef and chopped onion thoroughly in a pan.","Stir in drained, ready-to-eat green lentils and passata, then simmer to make a thick filling.","Spoon the filling into the peppers, sprinkle with cheese and bake until peppers soften and the filling is fully cooked and piping hot.","Check the beef is thoroughly cooked before serving and allow the filling to cool slightly for children."],"shepherdclassic":["Peel and chop the potatoes. Boil for 15–20 minutes until tender, drain, then mash with milk and butter.","Heat the oil in a large pan and soften the chopped onions and carrots. Add lamb mince and brown thoroughly, breaking up any lumps.","Make the gravy according to the packet using enough water for a thick filling. Stir into the mince and simmer for 10–15 minutes until fully cooked.","Heat the oven to 200°C (180°C fan). Spoon the filling into a baking dish, spread the mash on top and rough it up with a fork. Bake for 20–25 minutes until golden and piping hot.","Cook the peas and serve alongside the pie."],"chickenleekpastrypie":["Heat the oven to 200°C (180°C fan). Slice and wash the leeks. Cut the chicken into bite-sized pieces and peel and slice the carrots.","Heat the oil and cook the chicken until cooked through. Set aside, then soften the leeks in the same pan with the butter.","Stir the flour into the leeks, cook for a minute, then gradually add the milk and stock cube dissolved in a little hot water. Stir until thick and bubbling.","Return the chicken to the sauce and spoon into a baking dish. Cover with the pastry, seal the edges and cut a small steam hole. Bake for 25–30 minutes until golden and piping hot.","Boil or steam the carrots and peas until tender. Serve with thick slices of the pie."],"beefstewdumplings":["Chop the potatoes, carrots and onions. Toss the beef with around a tenth of the flour to lightly coat it.","Heat the oil in a heavy casserole dish. Brown the beef in batches, soften the onions, then return the beef to the dish.","Dissolve the stock cubes in about 800ml hot water, pour over the meat, cover and simmer gently for 90 minutes. Add potatoes and carrots, then simmer for a further 25 minutes or until the beef and vegetables are tender.","Mix the remaining flour and baking powder, rub in the butter and add cold water a little at a time until a soft dough forms. Divide into dumplings, around two per adult-equivalent portion.","Place the dumplings on top of the simmering stew, cover and cook gently for 20 minutes until fluffy and cooked through. Check the stew is piping hot before serving."],"lambhotpotclassic":["Heat the oven to 170°C (150°C fan). Slice the potatoes thinly, and chop the onions and carrots. Cut boneless lamb into chunks.","Heat the oil in an ovenproof casserole, brown the lamb in batches, then soften the onions. Stir in the flour and carrots.","Dissolve the stock cubes in about 500ml hot water and stir into the casserole. Bring to a simmer, then layer the potato slices over the top and dot with butter.","Cover and bake for around 90 minutes until the lamb is tender. Remove the lid for the final 20 minutes to brown the potatoes; allow longer if needed.","Shred the cabbage and steam or boil until tender. Serve with the hotpot."],"roastporkloin":["Heat the oven to 220°C (200°C fan). Peel and cut potatoes into chunks and parboil for 8–10 minutes. Drain and shake gently to roughen the edges.","Toss the potatoes and chopped carrots in most of the oil and spread on a roasting tray. Roast for 35–45 minutes, turning halfway, until tender and golden.","Brush the pork loin steaks with the remaining oil. Put them on a separate oven tray for the final 18–25 minutes, depending on thickness, until cooked through (follow the pack guidance). Rest briefly before slicing.","Steam or boil the kale until tender and prepare the gravy according to the packet. Serve the pork with the roast potatoes, vegetables and gravy."],"chickenescalopemash":["Heat the oven to 210°C (190°C fan). Peel and chop the potatoes and boil until tender.","Flatten or carefully slice the chicken breasts to an even thickness. Put flour, beaten eggs and breadcrumbs in three separate shallow bowls.","Dip each chicken piece into the flour, egg and breadcrumbs in that order. Place on a lightly oiled baking tray and drizzle with the remaining oil.","Bake for 20–25 minutes, turning halfway, until golden and cooked through. Check the thickest part is piping hot with no pink remaining.","Drain and mash the potatoes with milk and butter. Cook the peas and serve alongside the breaded chicken."],"minceonionmash":["Peel and chop the potatoes and carrots. Boil the potatoes for 15–20 minutes until tender and cook the carrots in a separate pan.","Heat the oil in a frying pan. Soften the sliced onions for 5 minutes, then add the beef mince and brown thoroughly.","Prepare the gravy according to the packet and stir it into the beef. Simmer gently for 10–15 minutes until the mince is fully cooked and the gravy thickens.","Drain the potatoes and mash with milk and butter. Serve the savoury mince with mash and carrots."],"broccolimacaroni":["Heat the oven to 200°C (180°C fan). Cook the macaroni until just tender, then drain. Cut the broccoli into florets and lightly steam until tender.","Melt the butter in a saucepan over medium heat. Stir in the flour and cook for a minute, then gradually whisk in the milk to make a smooth sauce.","Simmer gently while stirring until thickened. Take off the heat and stir in most of the grated cheese (choose vegetarian Cheddar) until melted.","Mix the pasta with the sauce, transfer to a baking dish and sprinkle with the remaining cheese. Bake for 15–20 minutes until bubbling and golden. Serve the broccoli alongside."],"leekpotatosoup":["Slice and thoroughly wash the leeks. Peel and dice the potatoes, and chop the onion.","Melt the butter in a large saucepan and soften the leeks and onion for 8–10 minutes without browning.","Add the potatoes and vegetable stock cubes dissolved in about 900ml hot water. Simmer for 20 minutes or until the potatoes are completely tender.","Blend some of the soup to thicken it, leaving a few soft potato chunks if you prefer. Stir in the milk and gently heat until piping hot, without boiling hard.","Serve in bowls with warmed bread rolls."]};let recipeIndex=0,recipeReturn='home',swapIndex=0;
const BATCH_COOK_IDS=new Set(["curry","cottage","pasta","bolognese","meatballs","beefpastabake","chilli","enchiladas","stroganoff","mincehash","pestopasta","tomatochickenpasta","traychicken","chickenbacon","chickenricebake","chickenpie","sausagecass","sausagepasta","sausagetray","sausagehotpot","porkmeatballs","hampasta","fishpie","tunapasta","chickpeacurry","lentilbolo","vegpastabake","maccheese","tomatocheesepasta","beanpotatobake","broccolipasta","chickenhotpot","chickenalfredo","chickenmushroom","chickentomatobake","chickensweetcornpasta","chickenbroccoli","chickenmushroomrice","chickenpea_pasta","chickencouscous2","chickenvegsoup","chickenpotatocurry","chickenham_bake","beefcottagepots","beefbeanrice","beefwrapbake","beefmushroompasta","beeftomatorice","beefcheesypasta","beefpotatoonepan","beefmeatballrice","sausagebeanpasta","sausagecheesybake","sausagecurry","porkpasta","baconpeapasta","tunapasta2","tunatomatopasta","fishpasta","lentilcurry","beanrice","chickpearice","lentilpasta","vegtraybake","mushroompasta","mushroomrice","broccolirice","beanpasta","spinachpasta","tomatorice","cheesepotatopie","lentilpie","chickpeapasta","chickenpie2","beefpotpie","sausagepie","hamcheesepie","tofuncurry","blackbeanrice","mixedbeanchilli","lentilshepherd","puytray","cannellinipasta","butterbeancurry","eggchickpeacurry","chickenkorma2","chickentikkabowls","chickenleekmashpie","chickenmeatballrice","chickenpolenta","chickenquinoatray","beefstewmash","beeflasagne2","meatloafmash","chillijackets2","beefpolenta","beeftacobowl","beefsweetpotatohash","porkpepperrice","gammonpineapplerice","tunafishcakeshome","prawntomatorice","pollockpotatotray","sweetpotatochickpeacurry2","lentildhal2","butterbeanpotstew","cauliflowercheeseroast","mushroomstroganoff2","tofusweetpotatocurry","rootveglentilroast"]);
const FREEZER_IDS=new Set(["curry","cottage","pasta","bolognese","meatballs","beefpastabake","chilli","enchiladas","chickenricebake","chickenpie","sausagecass","sausagehotpot","porkmeatballs","hampasta","fishpie","tunapasta","chickpeacurry","lentilbolo","vegpastabake","beanpotatobake","chickenhotpot","chickentomatobake","chickenbroccoli","chickenvegsoup","chickenpotatocurry","chickenham_bake","beefcottagepots","beefwrapbake","beefpotatoonepan","sausagebeanpasta","sausagecheesybake","sausagecurry","lentilcurry","lentilpasta","cheesepotatopie","lentilpie","chickenpie2","beefpotpie","sausagepie","hamcheesepie","tofuncurry","mixedbeanchilli","lentilshepherd","cannellinipasta","butterbeancurry","chickenkorma2","chickentikkabowls","chickenleekmashpie","chickenmeatballrice","chickenpolenta","beefstewmash","beeflasagne2","meatloafmash","chillijackets2","beefpolenta","beefsweetpotatohash","tunafishcakeshome","sweetpotatochickpeacurry2","lentildhal2","butterbeanpotstew","tofusweetpotatocurry"]);
function prepFlags(m){return{batch:!!m&&(m.batch===true||BATCH_COOK_IDS.has(m.id)),freeze:!!m&&(m.freeze===true||FREEZER_IDS.has(m.id))}}
function prepBadges(m){
 const flags=prepFlags(m),badges=[],side=homemadePotatoSide(m);
 if(flags.batch)badges.push('<span class="prepbadge batch" title="Easy to scale for extra portions">🍲 Batch cook</span>');
 if(flags.freeze)badges.push('<span class="prepbadge freeze" title="Suitable for freezing after cooking">❄️ Freezer friendly</span>');
 if(side)badges.push('<span class="prepbadge potato" title="Uses fresh potatoes for homemade '+side+'">🥔 Homemade '+side+'</span>');
 return badges.length?'<div class="prepbadges">'+badges.join('')+'</div>':'';
}
function prepDetail(m){
 const flags=prepFlags(m),side=homemadePotatoSide(m);
 if(!flags.batch&&!flags.freeze&&!side)return '';
 const bits=[];
 if(flags.batch)bits.push('<b>🍲 Batch cook:</b> This meal is a good candidate for making extra portions in one cooking session.');
 if(flags.freeze)bits.push('<b>❄️ Freezer friendly:</b> Cooked portions can generally be frozen. Cool promptly, label them, and follow the storage and reheating guidance for the ingredients and appliance you use.');
 if(side)bits.push('<b>🥔 Homemade '+side+':</b> The '+side+' are made from fresh potatoes, then baked or air-fried rather than relying on frozen '+side+'.');
 return '<div class="prepbadges">'+(flags.batch?'<span class="prepbadge batch">🍲 Batch cook</span>':'')+(flags.freeze?'<span class="prepbadge freeze">❄️ Freezer friendly</span>':'')+(side?'<span class="prepbadge potato">🥔 Homemade '+side+'</span>':'')+'</div><div class="small">'+bits.join('<br>')+'</div>';
}
const SUBS={"milk":{"dairy":"oatmilk","vegan":"oatmilk"},"cheese":{"dairy":"dairyfreecheese","vegan":"dairyfreecheese"},"creamcheese":{"dairy":"plantcreamcheese","vegan":"plantcreamcheese"},"yoghurts":{"dairy":"dairyfreeyoghurt","vegan":"dairyfreeyoghurt"},"pesto":{"dairy":"veganpesto","vegan":"veganpesto"},"mayo":{"egg":"veganmayo","vegan":"veganmayo"},"pasta":{"gluten":"gfpasta"},"spaghetti":{"gluten":"gfspaghetti"},"noodles":{"gluten":"gfnoodles"},"bread":{"gluten":"gfbread"},"wraps":{"gluten":"gfwraps"},"buns":{"gluten":"gfbuns"},"naan":{"gluten":"gfnaan"},"flour":{"gluten":"gfflour"},"breadcrumbs":{"gluten":"gfcrumbs"},"cereal":{"gluten":"gfcereal"},"oats":{"gluten":"gfoats"},"couscous":{"gluten":"gfcouscous"},"biscuits":{"gluten":"gfbiscuits"},"crackers":{"gluten":"gfcrackers"},"soy":{"gluten":"tamari"},"teriyaki":{"gluten":"tamari"}};
const breakfast=[
{n:'Cereal & banana',i:{cereal:350,milk:900,bananas:5}},
{n:'Porridge & fruit',i:{oats:350,milk:900,apples:3}},
{n:'Eggs on toast',i:{eggs:8,bread:10}},
{n:'Yoghurt, oats & fruit',i:{yoghurts:5,oats:180,bananas:3}},
{n:'Toast with peanut butter & fruit',i:{bread:10,peanutbutter:120,apples:3}},
{n:'Toast & jam with fruit',i:{bread:10,jam:100,bananas:3}}
];
const lunch=[
{n:'Ham & cheese sandwiches',i:{bread:10,ham:250,cheese:120}},
{n:'Tuna mayo wraps',i:{wraps:6,tuna:290,mayo:80}},
{n:'Cheese sandwiches',i:{bread:10,cheese:160}},
{n:'Beans on toast',i:{bread:10,beans:840}},
{n:'Egg mayo sandwiches',i:{bread:10,eggs:6,mayo:70}},
{n:'Chicken wraps',i:{wraps:6,chicken:350,lettuce:.4,mayo:60}},
{n:'Hummus salad wraps',i:{wraps:6,hummus:200,lettuce:.4,cucumber:1}},
{n:'Chickpea & sweetcorn wraps',i:{wraps:6,chickpeas:400,sweetcorn:250,mayo:60}},
{n:'Jacket potato, beans & cheese',i:{potatoes:1200,beans:840,cheese:140}},
{n:'Chicken mayo sandwiches',i:{bread:10,chicken:340,mayo:70,lettuce:.35}},
{n:'Ham & cheese wraps',i:{wraps:6,ham:280,cheese:120}},
{n:'Bacon & egg rolls',i:{rolls:6,bacon:250,eggs:5}},
{n:'Chicken & sweetcorn wraps',i:{wraps:6,chicken:350,sweetcorn:220,mayo:50}},
{n:'Ham pasta lunch bowls',i:{pasta:350,ham:270,cheese:100}},
{n:'Chicken & rice lunch bowls',i:{rice:350,chicken:350,mixed:330}},
{n:'Sausage sandwiches',i:{bread:10,sausages:9}},
{n:'Ham & egg sandwiches',i:{bread:10,ham:220,eggs:4}},
{n:'Chicken & cheese toasties',i:{bread:10,chicken:320,cheese:140}},
{n:'Bacon & chicken wraps',i:{wraps:6,bacon:160,chicken:270,lettuce:.3}},
{n:'Pork mince & rice bowls',i:{pork:350,rice:350,peas:200}}
];
const snacks=[
{n:'Popcorn',i:{popcorn:180}},{n:'Yoghurt & fruit',i:{yoghurts:5,bananas:3}},
{n:'Biscuits & milk',i:{biscuits:160,milk:700}},{n:'Fruit',i:{apples:3,bananas:3}},
{n:'Crackers & hummus',i:{crackers:150,hummus:160}},{n:'Rice cakes & peanut butter',i:{ricecakes:130,peanutbutter:100}}
];


// Calorie awareness is optional, adult-only information. Never a child food target.
// CoFID-matched food estimates are deliberately withheld if any ingredient lacks data.
const FAREFULLY_NUTRITION=window.FAREFULLY_NUTRITION||{};
let nutritionSelectedDay=0;
// Sensitive adult calorie references deliberately remain in memory only, never in the household cloud payload.
let nutritionOptedIn=false;
let nutritionAdultDailyReference=null;
function farefullyEstimatedCalories(m){
  if(!m||!m.i||typeof m.i!=='object')return null;
  const quantities=effectiveIngredients(m.i);
  const entries=Object.entries(quantities);
  if(!entries.length)return null;
  let kcal=0,unknown=[];
  for(const [id,amount] of entries){
    const food=FAREFULLY_NUTRITION[id],unit=P[id]?.u;
    if(!food||!Number.isFinite(food.k)||!Number.isFinite(amount)||amount<0||!unit){unknown.push(id);continue;}
    const grams=(unit==='g'?amount:unit==='ml'?amount:unit==='each'||unit==='slice'?
        (Number.isFinite(food.w)?amount*food.w:null):null);
    if(grams===null||!Number.isFinite(grams)||grams<0||grams>10000){unknown.push(id);continue;}
    const edible=Number.isFinite(food.f)?food.f:1;
    kcal+=(grams*edible/100)*food.k;
  }
  if(unknown.length)return{complete:false,unknown};
  // Farefully's recipe ingredient baseline is five adult-equivalent portions;
  // children use a separate 0.7 basket scaling factor, not a calorie target.
  return{complete:true,kcalAdult:Math.round((kcal/5)/10)*10,kcalRecipe:Math.round(kcal/10)*10};
}
function farefullyRenderRecipeNutrition(m){
  const out=document.getElementById('recipeNutritionEstimate');
  if(!out)return;
  const estimate=farefullyEstimatedCalories(m);
  out.textContent=estimate?.complete
   ?'Approximately '+estimate.kcalAdult+' kcal per adult-equivalent serving (rough estimate)'
   :'Estimate unavailable: complete food-composition information is not yet available for every ingredient in this recipe.';
}
function farefullyRenderDailyNutrition(){
  const free=document.getElementById('plusNutritionFree'),member=document.getElementById('plusNutritionMember');
  const select=document.getElementById('plusNutritionDay'),out=document.getElementById('plusNutritionResult');
  if(!free||!member||!select||!out)return;
  const isPlus=FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true;
  free.hidden=isPlus;member.hidden=!isPlus;
  if(!isPlus){
    const prefs=document.getElementById('plusNutritionGoalControls');
    const toggle=document.getElementById('plusNutritionOptIn');
    if(prefs)prefs.hidden=true;
    if(toggle)toggle.checked=false;
    nutritionOptedIn=false;
    nutritionAdultDailyReference=null;
    const input=document.getElementById('plusNutritionAdultReference');
    if(input)input.value='';
    return;
  }
  const size=state.plan?.length||0;
  if(nutritionSelectedDay>=size)nutritionSelectedDay=0;
  const options=Array.from({length:size},(_,day)=>'<option value="'+day+'">Day '+(day+1)+'</option>').join('');
  if(select.innerHTML!==options)select.innerHTML=options;
  select.value=String(nutritionSelectedDay);
  if(!size){out.textContent='Build a meal plan to see available nutrition estimates.';farefullyRenderNutritionPreferences([],false,0);return;}
  const day=nutritionSelectedDay;
  const items=[
    ['Breakfast',slotFor(breakfast,day)],['Lunch',ffCookOnceLunch(day)],
    ['Dinner',meal(day)],['Planned snack',slotFor(snacks,day)]
  ];
  const rows=items.map(([label,dish])=>({label,estimate:farefullyEstimatedCalories(dish)}));
  const complete=rows.every(row=>row.estimate?.complete);
  const lines=rows.map(row=>'<div style="display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #e4ede5;padding:9px 0"><span>'+esc(row.label)+'</span><b>'+(row.estimate?.complete?row.estimate.kcalAdult+' kcal':'Not available')+'</b></div>').join('');
  out.innerHTML=lines+(complete
    ?'<p style="margin:12px 0 0;font-weight:850;color:#185641">Estimated planned day: '+rows.reduce((sum,row)=>sum+row.estimate.kcalAdult,0)+' kcal per adult-equivalent serving pattern</p>'
    :'<p class="small" style="margin:11px 0 0">No daily total is displayed because one or more meals lack complete ingredient data. Available meal estimates are shown separately.</p>');
  farefullyRenderNutritionPreferences(rows,complete,day);
}


function farefullyNutritionSuggestions(day){
  if(!(FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true&&nutritionOptedIn))return[];
  const current=meal(day), currentEnergy=farefullyEstimatedCalories(current);
  if(!current||!currentEnergy?.complete||!Number.isFinite(currentEnergy.kcalAdult))return[];
  const existing=new Set(state.plan);
  return allDinners()
    .filter(m=>m?.id&&!existing.has(m.id)&&!hardBlocked(m)&&!excessiveRepeat(m,day)
      &&Number(m.t)<=(Number(state.maxTime)||45))
    .map(m=>({m,energy:farefullyEstimatedCalories(m),fit:fitScore(m)}))
    .filter(row=>row.energy?.complete&&row.energy.kcalAdult>=400
      &&row.energy.kcalAdult<=currentEnergy.kcalAdult-60)
    .sort((a,b)=>b.fit-a.fit||b.energy.kcalAdult-a.energy.kcalAdult||a.m.n.localeCompare(b.m.n))
    .slice(0,3);
}
function farefullyRenderNutritionPreferences(rows,complete,day){
  const controls=document.getElementById('plusNutritionGoalControls');
  const toggle=document.getElementById('plusNutritionOptIn');
  const refInput=document.getElementById('plusNutritionAdultReference');
  const comparison=document.getElementById('plusNutritionAdultGoalMessage');
  const ideas=document.getElementById('plusNutritionIdeas');
  if(!controls||!toggle||!refInput||!comparison||!ideas)return;
  const permitted=FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true;
  toggle.checked=permitted&&nutritionOptedIn;
  controls.hidden=!permitted||!nutritionOptedIn;
  if(!permitted||!nutritionOptedIn)return;
  const value=refInput.value.trim();
  if(!value){
    nutritionAdultDailyReference=null;
    comparison.textContent='No daily reference entered. This is completely optional.';
  }else{
    const n=Number(value);
    if(!Number.isInteger(n)||n<1600||n>3500){
      nutritionAdultDailyReference=null;
      comparison.textContent='Please enter a whole-number adult reference between 1,600 and 3,500 kcal, or leave this blank.';
    }else{
      nutritionAdultDailyReference=n;
      comparison.textContent=complete
        ?'Your entered daily reference: '+n+' kcal. Approximate listed meals for this adult: '
          +rows.reduce((total,row)=>total+row.estimate.kcalAdult,0)
          +' kcal. This is a comparison only, not a calorie allowance or full record of everything eaten.'
        :'Your entered daily reference: '+n+' kcal. A reliable day comparison is unavailable because one or more planned meals lack nutrition information.';
    }
  }
  if(!state.plan?.length){ideas.textContent='Build a meal plan to see suitable dinner alternatives.';return;}
  const dinner=meal(day),energy=farefullyEstimatedCalories(dinner);
  if(!energy?.complete){
    ideas.textContent='Dinner suggestions are unavailable today because the current recipe lacks complete calorie information.';
    return;
  }
  const suggestions=farefullyNutritionSuggestions(day);
  if(!suggestions.length){
    ideas.textContent='No different dinner currently meets all household rules, available nutrition data and your normal cooking-time preference. Your existing dinner is unchanged.';
    return;
  }
  ideas.innerHTML=suggestions.map(({m,energy:estimate})=>
    '<div style="border-top:1px solid #d7e5db;padding:10px 0;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">'
    +'<div><strong>'+esc(m.n)+'</strong><div class="small">About '+estimate.kcalAdult
    +' kcal per adult-equivalent portion · '+Number(m.t)+' min · '+esc(householdFit(m).label)
    +'</div></div><button class="soft" type="button" data-nutrition-swap="'+esc(m.id)+'">Choose this dinner</button></div>'
  ).join('');
}
function farefullyChooseNutritionSuggestion(id){
  if(!(FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true&&nutritionOptedIn))return false;
  const day=nutritionSelectedDay;
  const choice=farefullyNutritionSuggestions(day).find(x=>x.m.id===id);
  if(!choice||day<0||day>=state.plan.length||basketReviewLocked())return false;
  // A swap affects the shared family meal, not an individual child calorie allowance.
  state.plan[day]=choice.m.id;
  calc();save();render();
  showToast('Dinner replaced with '+choice.m.n+' for your household');
  return true;
}

function pf(){return(state.adults+state.children*.7)/5}function add(a,b,f=1){for(const[k,v]of Object.entries(b))a[k]=(a[k]||0)+v*f}function allDinners(){return D.concat((state&&Array.isArray(state.customRecipes))?state.customRecipes:[])}function meal(i){return allDinners().find(x=>x.id===state.plan[i])}

function hasAvoid(k){return(state.avoidGroups||[]).includes(k)}
function hasAllergen(k){return(state.allergens||[]).includes(k)}
function needDairyFree(){return state.dietPattern==='vegan'||hasAvoid('dairy')||hasAllergen('milk')}
function coeliacMode(){return hasAvoid('coeliac')}
function wheatFreeMode(){return hasAvoid('wheat')}
function needGlutenFree(){return coeliacMode()||hasAvoid('gluten')||hasAllergen('gluten')}
function needEggFree(){return state.dietPattern==='vegan'||hasAvoid('egg')||hasAllergen('egg')}
const WHEAT_SOURCE_IDS=new Set(['bread','wraps','buns','naan','pastry','pasta','spaghetti','noodles','couscous','soy','flour','breadcrumbs','biscuits','bulgur','orzo','penne','fusilli','macaroni','lasagne','gnocchi','eggnoodles','udon','ramen','pitta','bagels','rolls','ciabatta','sourdough','flatbreads','fishfingers','fishcakes','vegansausages','worcester','hoisin','teriyaki','wheatbiscuits','crackers','pretzels']);
function adaptIngredient(id){
  let target=id;
  if(needDairyFree()&&SUBS[target]?.dairy)target=SUBS[target].dairy;
  if(needEggFree()&&SUBS[target]?.egg)target=SUBS[target].egg;
  if((needGlutenFree()||wheatFreeMode())&&SUBS[target]?.gluten)target=SUBS[target].gluten;
  if(state.dietPattern==='vegan'&&SUBS[target]?.vegan)target=SUBS[target].vegan;
  if(target==='oatmilk'&&needGlutenFree()){
    if(!hasAllergen('soy'))target='soymilk';else if(!hasAllergen('tree_nuts'))target='almondmilk';else target='coconutdrink'
  }
  return target
}
function effectiveIngredients(obj){const out={};for(const[id,q]of Object.entries(obj||{})){const k=adaptIngredient(id);out[k]=(out[k]||0)+q}return out}
const COELIAC_WHOLE_FOODS=new Set(['beef','pork','chicken','whole','gammon','bacon','turkeymince','turkeybreast','chickenthigh','chickendrum','chickenmince','beefsteak','dicedbeef','leanbeef','porkchops','porkloin','dicedpork','lambmince','lambleg','cod','haddock','pollock','salmon','whitefish','mackerel','eggs','milk','cheese','butter','rice','basmati','longgrain','brownrice','quinoa']);
function coeliacLabelCheck(id){const p=P[id];if(!p)return true;if(p.c==='Produce')return false;return !COELIAC_WHOLE_FOODS.has(id)}
function wheatLabelCheck(id){const p=P[id];if(!p)return true;if(p.c==='Produce')return false;return !COELIAC_WHOLE_FOODS.has(id)}
const METHOD_TERMS={soy:'soy sauce',teriyaki:'teriyaki sauce',milk:'milk',cheese:'cheese',creamcheese:'cream cheese',mayo:'mayo',pasta:'pasta',spaghetti:'spaghetti',noodles:'noodles',bread:'bread',wraps:'wraps',buns:'buns',naan:'naan',flour:'flour',breadcrumbs:'breadcrumbs',cereal:'cereal',oats:'oats',couscous:'couscous',biscuits:'biscuits',crackers:'crackers'};
function adaptMethodText(text,m){
  let out=String(text||'');
  for(const id of Object.keys(m?.i||{})){
    const target=adaptIngredient(id);if(target===id||!P[target])continue;
    const term=METHOD_TERMS[id]||P[id]?.n;if(!term)continue;
    const replacement=P[target].n.toLowerCase();
    out=out.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),replacement)
  }
  return out
    .replace(/until hot until fully cooked and lightly coloured/gi,'until hot and lightly coloured')
    .replace(/until wilted until fully cooked and lightly coloured/gi,'until wilted')
    .replace(/add the remaining ingredients and add /gi,'add ')
    .replace(/add the remaining ingredients and stir through /gi,'stir through ')
}
function ingredientBlocked(id){
  const x=CANONICAL[id]||{animal:'plant',allergens:[],pork:false};
  if(state.dietPattern==='vegetarian'&&(x.animal==='meat'||x.animal==='fish'))return true;
  if(state.dietPattern==='pescatarian'&&x.animal==='meat')return true;
  if(state.dietPattern==='vegan'&&['meat','fish','dairy','egg'].includes(x.animal))return true;
  if(hasAvoid('pork')&&x.pork)return true;
  if(hasAvoid('dairy')&&x.animal==='dairy')return true;
  if(hasAvoid('egg')&&x.animal==='egg')return true;
  if(needGlutenFree()&&(x.allergens||[]).includes('gluten'))return true;
  if(wheatFreeMode()&&WHEAT_SOURCE_IDS.has(id))return true;
  if((x.allergens||[]).some(a=>hasAllergen(a)))return true;
  return false
}
const INGREDIENT_PREF_FAMILIES={
  cheese:new Set(['cheese','creamcheese','mozzarella','parmesan','feta','halloumi','dairyfreecheese','dairyfreeblock','plantcreamcheese']),
  onions:new Set(['onions','springonions']),
  broccoli:new Set(['broccoli']),
  mushrooms:new Set(['mushrooms']),
  peppers:new Set(['peppers']),
  tomatoes:new Set(['tomatoes','cherrytomatoes','choppedtom','passata','tomatopuree']),
  sweetcorn:new Set(['sweetcorn','sweetcorn_tin','freshcorn']),
  peas:new Set(['peas']),
  carrots:new Set(['carrots']),
  spinach:new Set(['spinach']),
  courgettes:new Set(['courgettes']),
  cucumber:new Set(['cucumber']),
  lettuce:new Set(['lettuce']),
  aubergine:new Set(['aubergine']),
  cauliflower:new Set(['cauliflower']),
  garlic:new Set(['garlic','garlicgranules']),
  potatoes:new Set(['potatoes','gnocchi']),
  sweetpotatoes:new Set(['sweetpotatoes']),
  polenta:new Set(['polenta']),
  bread:new Set(['bread','pitta','rolls','flatbreads','gfbread']),
  cream:new Set(['doublecream','sourcream','plantcream']),
  yoghurt:new Set(['yoghurts','greekyoghurt','plainyoghurt','dairyfreeyoghurt']),
  coconutmilk:new Set(['coconutmilk']),
  tuna:new Set(['tuna']),
  chickpeas:new Set(['chickpeas']),
  lentils:new Set(['lentils','greenlentils','puylentils']),
  beans:new Set(['beans','kidney','blackbeans','cannellini','butterbeans','mixedbeans'])
};
function neverIngredientIds(){
  const out=new Set();for(const[key,ids]of Object.entries(INGREDIENT_PREF_FAMILIES)){if(state.taste?.ingredients?.[key]===-2)ids.forEach(id=>out.add(id))}
  if(state.taste?.proteins?.['Halloumi & cheese']===-2)INGREDIENT_PREF_FAMILIES.cheese.forEach(id=>out.add(id));
  return out
}
function objectPreferenceBlocked(obj){const blocked=neverIngredientIds();return Object.keys(effectiveIngredients(obj||{})).some(id=>blocked.has(id))}
function objectTasteNeverBlocked(obj,name=''){const pseudo={i:obj||{},n:name||'',d:'',cat:''};return mealProteinTags(pseudo).some(k=>state.taste?.proteins?.[k]===-2)||mealStyles(pseudo).some(k=>state.taste?.styles?.[k]===-2)}
function freeTextBlocked(name,obj){
  const terms=(state.avoid||[]).map(x=>x.toLowerCase().trim()).filter(Boolean);if(!terms.length)return false;
  const ingredients=Object.keys(effectiveIngredients(obj||{})).map(k=>P[k]?.n||k).join(' ');
  const hay=((name||'')+' '+ingredients).toLowerCase();return terms.some(a=>hay.includes(a))
}
function objectBlocked(obj,name=''){return Object.keys(effectiveIngredients(obj)).some(ingredientBlocked)||objectPreferenceBlocked(obj)||objectTasteNeverBlocked(obj,name)||freeTextBlocked(name,obj)}
const PACKED_LUNCH_NAMES=new Set(['Ham & cheese sandwiches','Tuna mayo wraps','Cheese sandwiches','Egg mayo sandwiches','Chicken wraps','Hummus salad wraps','Chickpea & sweetcorn wraps','Chicken mayo sandwiches','Ham & cheese wraps','Chicken & sweetcorn wraps','Ham & egg sandwiches']);
function slotFor(arr,i){const pool=arr===lunch&&state.packedLunchMode?arr.filter(x=>PACKED_LUNCH_NAMES.has(x.n)):arr;const allowed=pool.filter(x=>!objectBlocked(x.i,x.n));return allowed.length?allowed[i%allowed.length]:null}
function safeSlotName(x){return x?x.n:'No matching option — review dietary filters'}
function generic(m){return'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="330"><defs><linearGradient id="g"><stop stop-color="#dfeadf"/><stop offset="1" stop-color="#f3dfd3"/></linearGradient></defs><rect width="100%" height="100%" rx="34" fill="url(#g)"/><text x="250" y="195" text-anchor="middle" font-size="105">${m.e||'🍽️'}</text></svg>`)}function image(m){return m?.img||RECIPE_PHOTOS[m?.id]?.src||generic(m)}function photoBackground(m){const main=image(m),fallback=generic(m);return main===fallback?`url('${fallback}')`:`url('${main}'),url('${fallback}')`}function cost(m){return retailerRecipeCost(m,selectedRetailer())}function mealProtein(m){
  if(!m)return'Vegetarian';
  if(['Chicken','Beef','Lamb','Fish','Vegetarian','Pork & sausage'].includes(m.cat))return m.cat;
  const keys=Object.keys(m.i||{});
  if(keys.some(k=>['whitefish','salmon','tuna','fishfingers'].includes(k)))return'Fish';
  if(keys.some(k=>['chicken','whole'].includes(k)))return'Chicken';
  if(keys.includes('beef'))return'Beef';
  if(keys.some(k=>['lambmince','lambleg'].includes(k)))return'Lamb';
  if(keys.some(k=>['pork','sausages','gammon','bacon','ham'].includes(k)))return'Pork & sausage';
  return'Vegetarian'
}
function mealProteinTags(m){
  if(!m)return[];
  const k=Object.keys(effectiveIngredients(m.i||{})),tags=[];
  const broad=mealProtein(m);if(broad)tags.push(broad);
  if(k.includes('eggs'))tags.push('Eggs');
  if(k.some(x=>['tofu','tempeh','edamame'].includes(x)))tags.push('Tofu & tempeh');
  if(k.some(x=>['beans','kidney','chickpeas','lentils','blackbeans','cannellini','butterbeans','mixedbeans','greenlentils','puylentils'].includes(x)))tags.push('Beans & lentils');
  if(k.some(x=>['falafel','hummus'].includes(x)))tags.push('Falafel & hummus');
  if(k.some(x=>['halloumi','cheese','creamcheese','mozzarella','parmesan','feta','dairyfreecheese','dairyfreeblock','plantcreamcheese'].includes(x)))tags.push('Halloumi & cheese');
  return[...new Set(tags)]
}
function mealStyles(m){
  if(!m)return[];
  const n=(m.n+' '+m.d).toLowerCase(),k=Object.keys(m.i||{}),a=[];
  if(/\bwedges?\b/.test(n))a.push('wedges');
  if(/\bchips?\b/.test(n))a.push('chips');
  if(/\b(mash|mashed potatoes)\b/.test(n))a.push('mash');
  if(/\bburgers?\b/.test(n))a.push('burger');
  if(k.some(x=>['pasta','spaghetti','orzo','penne','fusilli','macaroni','lasagne','gfpasta','gfspaghetti'].includes(x)))a.push('pasta');
  if(k.some(x=>['rice','basmati','longgrain','brownrice','jasminerice','wildrice'].includes(x)))a.push('rice');
  if(k.includes('wraps')||/taco|quesadilla|wrap/.test(n))a.push('wraps');
  if(/curry/.test(n)||k.includes('curry'))a.push('curry');
  if(k.some(x=>['noodles','eggnoodles','ricenoodles','udon','ramen','gfnoodles'].includes(x)))a.push('noodles');
  if(/tray|one-tray/.test(n))a.push('traybake');
  if(/pie|bake|hotpot/.test(n))a.push('pie');
  if(m.cat==='Roast'||/roast/.test(n))a.push('roast');
  if(m.t<=25)a.push('quick');
  return[...new Set(a)]
}
// Pure presentation helper: labels homemade chips/wedges in recipe cards.
// The planner no longer rewards or forces these dishes into meal plans.
function homemadePotatoSide(m){
 if(!m?.i?.potatoes)return '';
 const styles=mealStyles(m);
 if(styles.includes('wedges'))return 'wedges';
 if(styles.includes('chips'))return 'chips';
 return '';
}
function homemadeChipsWedges(m){return !!homemadePotatoSide(m)}
// Avoid predictable weekly repeats. Chips and wedges remain distinct sides.
function excessiveRepeat(m,day,plan=state.plan,lookup=null){
 const styles=mealStyles(m),week=Math.floor(day/7),weeks=Math.max(1,Math.ceil((state.days||14)/7));
 const limits=[['wedges',1,weeks],['chips',1,weeks],
               ['burger',2,Math.max(2,Math.ceil((state.days||14)/5))]];
 const dishes=lookup||new Map(allDinners().map(x=>[x.id,x]));
 for(const [tag,perWeek,overall] of limits){
   if(!styles.includes(tag))continue;
   let weekly=0,total=0;
   for(let i=0;i<plan.length;i++){
     if(i===day)continue;
     const current=dishes.get(plan[i]);
     if(!current||!mealStyles(current).includes(tag))continue;
     total++;
     if(Math.floor(i/7)===week)weekly++;
   }
   if(weekly>=perWeek||total>=overall)return true;
 }
 return false;
}

// Balanced variety is a preference, never an override for food safety or a strict exclusion.
// Apply soft penalties to repeated staples and proteins within each seven-day window.
function mealStaple(m){
  if(!m)return '';
  const keys=Object.keys(effectiveIngredients(m.i||{})),styles=mealStyles(m);
  if(styles.includes('noodles'))return 'noodles';
  if(styles.includes('pasta'))return 'pasta';
  if(styles.includes('rice'))return 'rice';
  if(styles.includes('wraps'))return 'wraps';
  if(styles.some(x=>['wedges','chips','mash'].includes(x))||keys.some(x=>['potatoes','sweetpotatoes','gnocchi'].includes(x)))return 'potatoes';
  if(keys.some(x=>['bread','buns','pitta','flatbreads','gfbread','rolls'].includes(x)))return 'bread';
  return '';
}
function weeklyVarietyPenalty(m,day,plan=state.plan,lookup=null){
  if(!m||!Array.isArray(plan))return 0;
  const meals=lookup||new Map(allDinners().map(x=>[x.id,x]));
  const week=Math.floor(day/7),start=week*7,end=Math.min(plan.length,start+7);
  const staple=mealStaple(m),protein=mealProtein(m);
  const weight=state.priority==='variety'?1.4:state.priority==='family'?0.7:1;
  let matchingStaples=0,matchingProteins=0,penalty=0;
  for(let i=start;i<end;i++){
    if(i===day)continue;
    const other=meals.get(plan[i]);
    if(!other)continue;
    if(staple&&mealStaple(other)===staple)matchingStaples++;
    if(mealProtein(other)===protein)matchingProteins++;
    if(Math.abs(i-day)===1){
      if(staple&&mealStaple(other)===staple)penalty+=12;
      if(mealProtein(other)===protein)penalty+=8;
      if(ingredientSimilarity(other,m)>.62)penalty+=8;
    }
  }
  if(staple&&matchingStaples>=2)penalty+=(matchingStaples-1)*7;
  if(matchingProteins>=3)penalty+=(matchingProteins-2)*8;
  return penalty*weight;
}
function hardBlocked(m){
  if(state.ratings?.[m.id]==='never')return true;
  const protein=mealProtein(m);
  if(state.vegFrequency==='never'&&protein==='Vegetarian')return true;
  if(state.fishFrequency==='never'&&protein==='Fish')return true;
  const proteinTags=mealProteinTags(m),styles=mealStyles(m);
  if(proteinTags.some(k=>state.taste?.proteins?.[k]===-2))return true;
  if(styles.some(k=>state.taste?.styles?.[k]===-2))return true;
  if(objectPreferenceBlocked(m.i))return true;
  const eff=effectiveIngredients(m.i);if(Object.keys(eff).some(ingredientBlocked))return true;
  return freeTextBlocked((m.n||'')+' '+(m.d||''),m.i)
}
// Deliberately curated, not guessed from promotional recipe descriptions.
// Keep less familiar dishes discoverable and available to adventurous profiles.
const FAMILY_CLASSIC_IDS=new Set(["curry","sausage","cottage","fish","roast","pasta","jacket","bolognese","meatballs","beefpastabake","chilli","burgers","stroganoff","fajitas","traychicken","chickennoodles","friedrice","chickenburgers","chickenpie","sausagecass","sausagepasta","sausagetray","toad","gammonegg","hampasta","gammonroast","fishpie","tunapasta","tunajackets","chickpeacurry","lentilbolo","vegpastabake","eggfriedrice","omelette","maccheese","tomatocheesepasta","broccolipasta","breakfastdinner","chickenhotpot","chickenalfredo","chickenmushroom","chickenbroccoli","chickenvegsoup","chickenham_bake","beefcottagepots","beefcheesypasta","beefpotatoonepan","sausagepotatohash","baconpeapasta","tunapasta2","fishwedges","salmonpasta","salmonpotatoes","fishfingerbuns","lentilcurry","mushroompasta","cheesepotatopie","lentilpie","roastgammon2","chickenroasttray","sausageroast","chickenpie2","beefpotpie","sausagepie","roastfish","vegroast","hamcheesepie","mixedbeanchilli","lentilshepherd","chickenkorma2","chickenleekmashpie","chickengravyMash","beefstewmash","beeflasagne2","meatloafmash","steakwedges","chillijackets2","porkchopsmash","sausagechipsbeans2","codchipspeas2","salmonwedgesbeans","tunafishcakeshome","veggieburgerswedges","vegansausagemash","cauliflowercheeseroast","eggchipspeas2","chickendrumroast","porkchoproast","haddocklemonroast","vegbeanminestrone","porkapplecasserole"]);
const HOME_COOKED_CLASSICS=new Set(["sausage","cottage","fish","roast","jacket","bolognese","meatballs","beefpastabake","chilli","burgers","traychicken","chickenpie","sausagecass","toad","gammonegg","gammonroast","fishpie","tunapasta","tunajackets","lentilbolo","vegpastabake","omelette","maccheese","cheesepotatopie","lentilpie","roastgammon2","chickenroasttray","sausagehotpot","sausageroast","chickenpie2","beefpotpie","sausagepie","roastfish","vegroast","hamcheesepie","lentilshepherd","chickenleekmashpie","chickengravyMash","beefstewmash","beeflasagne2","meatloafmash","porkchopsmash","sausagechipsbeans2","codchipspeas2","tunafishcakeshome","vegansausagemash","cauliflowercheeseroast","eggchipspeas2","chickendrumroast","porkchoproast","haddocklemonroast","vegbeanminestrone","porkapplecasserole"]);
const EXPERIMENTAL_DINNER_IDS=new Set(["beefshepherdwraps","gammonpineapplerice","baconcheeserice","sausagecurry","sausagenoodles","beefburgerbowl","chickenpolenta","beefpolenta","chickenquinoatray","salmonquinoa","eggbeanrice","creamyricelentils","chickenpizzawraps","sausagewraps","chickenmeatballrice","beefmeatballrice"]);
function familyDinnerTier(m){
  if(!m)return 1;
  if(m.family||m.custom||HOME_COOKED_CLASSICS.has(m.id))return 3;
  if(FAMILY_CLASSIC_IDS.has(m.id))return 2;
  return EXPERIMENTAL_DINNER_IDS.has(m.id)?0:1;
}
function familiarCue(m){return [0,3,9,14][familyDinnerTier(m)]}
function familyMenuBias(m){
  if(state.novelty==='adventurous')return 0;
  const rated=state.ratings?.[m.id];
  if(rated==='love'||rated==='good'||m.custom)return 12;
  // Never let a generic family preference override a stated dislike.
  if(rated==='mixed'||mealProteinTags(m).some(k=>state.taste?.proteins?.[k]===-1)||mealStyles(m).some(k=>state.taste?.styles?.[k]===-1))return 0;
  const keys=new Set(Object.keys(effectiveIngredients(m.i)));
  if(Object.entries(INGREDIENT_PREF_FAMILIES).some(([k,ids])=>state.taste?.ingredients?.[k]===-1&&[...ids].some(id=>keys.has(id))))return 0;
  const tier=familyDinnerTier(m);
  if(tier===0)return state.novelty==='familiar'||state.priority==='family'?-28:-18;
  if(tier<2)return 0;
  const family=state.priority==='family'||state.novelty==='familiar';
  const special=state.priority==='budget'||state.priority==='quick'||state.priority==='variety';
  const bonus=tier===3?(family?42:special?15:36):(family?12:special?5:9);
  // Slow braises and Sunday-style dinners shouldn't displace quicker defaults when time is tight.
  return m.t>(state.maxTime||45)+15?Math.min(4,bonus):bonus;
}
function preferredDinnerPool(allowed,days=state.days||7){
  if(state.novelty==='adventurous')return allowed;
  const familiar=allowed.filter(m=>familyDinnerTier(m)>0||['love','good'].includes(state.ratings?.[m.id]));
  // Only narrow the pool after strict restrictions have been applied; preserve choice
  // for households whose dietary rules make the familiar catalogue too small.
  if(familiar.length<days)return allowed;
  for(const [kind,protein] of [['veg','Vegetarian'],['fish','Fish']]){
    const required=Math.min(targetCount(kind),allowed.filter(m=>mealProtein(m)===protein).length);
    if(familiar.filter(m=>mealProtein(m)===protein).length<required)return allowed;
  }
  return familiar;
}
function stringHash(v){let h=2166136261;for(const ch of String(v)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function preferenceSignature(){
  const protein=Object.entries(state.taste?.proteins||{}).sort().map(([k,v])=>k+':'+v).join(',');
  const styles=Object.entries(state.taste?.styles||{}).sort().map(([k,v])=>k+':'+v).join(',');
  const ingredients=Object.entries(state.taste?.ingredients||{}).sort().map(([k,v])=>k+':'+v).join(',');
  return [state.novelty,state.priority,state.maxTime,state.vegFrequency,state.fishFrequency,state.dietPattern,(state.avoidGroups||[]).slice().sort().join(','),(state.allergens||[]).slice().sort().join(','),protein,styles,ingredients,Math.round(state.budget),Math.round(normaliseExtrasAllowance(state.extrasAllowance)*100)].join('|')
}
function recentExposure(id){
  const plans=state.recentPlans||[];let score=0;
  plans.forEach((p,idx)=>{if(p.includes(id))score+=Math.max(1,4-idx)});
  return score
}
function controlledVariation(m,i,generation,signature){
  const raw=stringHash(`${m.id}|${i}|${generation}|${signature}`)%10000;
  const unit=raw/9999;
  const amp=state.novelty==='adventurous'?10:state.priority==='variety'?8:state.novelty==='familiar'?3:5;
  return unit*amp
}
function ingredientSimilarity(a,b){
  if(!a||!b)return 0;const A=new Set(Object.keys(effectiveIngredients(a.i||{}))),B=new Set(Object.keys(effectiveIngredients(b.i||{})));
  if(!A.size||!B.size)return 0;let same=0;A.forEach(x=>{if(B.has(x))same++});return same/Math.max(A.size,B.size)
}
function fitScore(m){
  let s=64;if(m?.custom)s+=8;
  const protein=mealProtein(m),proteinTags=mealProteinTags(m),styles=mealStyles(m),pp=state.taste?.proteins?.[protein]||0;
  s+=pp===1?12:pp===-1?-30:pp===-2?-80:0;
  let pd=0;proteinTags.filter(x=>x!==protein).forEach(k=>{const v=state.taste?.proteins?.[k]||0;pd+=v===1?8:v===-1?-22:v===-2?-80:0});
  s+=Math.max(-18,Math.min(18,pd));
  let sd=0;styles.forEach(k=>{const v=state.taste?.styles?.[k]||0;sd+=v===1?7:v===-1?-20:v===-2?-80:0});
  s+=Math.max(-18,Math.min(18,sd));
  const effectiveKeys=new Set(Object.keys(effectiveIngredients(m.i||{})));let idBoost=0;
  for(const[key,ids]of Object.entries(INGREDIENT_PREF_FAMILIES)){const v=state.taste?.ingredients?.[key]||0;if([...ids].some(id=>effectiveKeys.has(id)))idBoost+=v===1?5:v===-1?-24:v===-2?-90:0}
  s+=Math.min(12,idBoost);
  if(m.t<=Math.min(state.maxTime||45,30))s+=4;
  if(m.t>(state.maxTime||45))s-=Math.min(20,8+Math.ceil((m.t-state.maxTime)/10)*4);
  const r=state.ratings?.[m.id];
  if(r==='love')s+=22;else if(r==='good')s+=11;else if(r==='mixed')s-=12;
  const keys=Object.keys(effectiveIngredients(m.i)),owned=keys.filter(k=>(state.pantry[k]||0)>0).length;
  s+=keys.length?Math.min(8,Math.round(owned/keys.length*10)):0;
  const ppCost=cost(m)/Math.max(1,state.adults+state.children);
  if(state.priority==='budget')s+=Math.max(-18,18-Math.round(ppCost*7));
  else if(state.priority==='quick')s+=m.t<=20?20:m.t<=30?12:m.t>45?-18:0;
  else if(state.priority==='family'){s+=pp===1?8:pp===-1?-8:0;if(r==='love')s+=10;s+=familiarCue(m)}
  if(state.novelty==='familiar'){if(r==='love')s+=18;else if(r==='good')s+=12;else s+=familiarCue(m)}
  if(state.novelty==='adventurous'){if(!r)s+=10;else if(r==='love')s-=2}
  if(state.useWeeklyOffers)s+=recipeOfferInfo(m).bonus;
  return Math.max(10,Math.min(99,Math.round(s)))
}
function matchClass(v){return v>=78?'':v>=60?'mid':'low'}

// Household Fit is not a percentage or a probability of enjoyment.
// fitScore is only for internal ranking; these labels show actual preferences.
function householdFit(m){
 if(!m)return {label:'Not assessed',kind:'consider',icon:'○',reasons:['Recipe details are unavailable.']};
 if(hardBlocked(m))return {label:'Outside your rules',kind:'excluded',icon:'⚠',reasons:['This recipe conflicts with a strict food exclusion, dietary rule or “Don’t suggest” rating, so it cannot be recommended.']};
 const keys=new Set(Object.keys(effectiveIngredients(m.i||{})));
 const positives=[],negatives=[],taste=state.taste||{};
 const check=(label,v)=>{if(v===1)positives.push(label);else if(v===-1)negatives.push(label)};
 for(const tag of mealProteinTags(m))check(tag,taste.proteins?.[tag]);
 for(const tag of mealStyles(m)){
   if(Object.prototype.hasOwnProperty.call(taste.styles||{},tag))
     check(tag==='quick'?'quick meals':tag+' meals',taste.styles[tag]);
 }
 for(const [label,ids] of Object.entries(INGREDIENT_PREF_FAMILIES)){
   if([...ids].some(k=>keys.has(k)))check(label,taste.ingredients?.[label]);
 }
 const rating=state.ratings?.[m.id],limit=Number(state.maxTime)||45,withinTime=Number(m.t)<=limit;
 const cautious=!!negatives.length||!withinTime||rating==='mixed';
 const strong=rating==='love'||(rating==='good'&&positives.length>0)||positives.length>=2;
 const kind=cautious?'consider':strong?'excellent':'good';
 const label=kind==='excellent'?'Excellent fit':kind==='good'?'Good fit':'Worth considering';
 const icon=kind==='excellent'?'★':kind==='good'?'✓':'◌';
 const reasons=['Meets your saved strict exclusions and dietary settings at recipe-ingredient level.'];
 if(rating==='love')reasons.push('You previously rated this recipe “Loved it”.');
 else if(rating==='good')reasons.push('You previously rated this recipe “Good”.');
 else if(rating==='mixed')reasons.push('You previously rated this recipe “Mixed”.');
 if(positives.length)reasons.push('Includes '+positives.slice(0,3).join(', ')+' you marked “Love it”.');
 if(negatives.length)reasons.push('Includes '+negatives.slice(0,3).join(', ')+' you marked “Not keen”.');
 reasons.push('About '+m.t+' minutes, '+(withinTime?'within':'above')+' your '+limit+'-minute cooking preference.');
 if(!positives.length&&!rating)reasons.push('No matching favourites or past rating yet. Rate recipes to make future suggestions more personal.');
 return {label,kind,icon,reasons};
}
function householdFitBadge(m){
 const f=householdFit(m);
 return '<span class="matchbadge '+f.kind+'" title="Based on saved preferences; not a percentage or guarantee.">'+esc(f.icon+' '+f.label)+'</span>';
}
function householdFitExplanation(m,expanded=false){
 const f=householdFit(m);
 return '<details class="household-fit-details"'+(expanded?' open':'')+'>'
  +'<summary>'+(f.kind==='excluded'?'Why this recipe is excluded':'Why this fits your household')+'</summary>'
  +'<ul>'+f.reasons.map(reason=>'<li>'+esc(reason)+'</li>').join('')+'</ul>'
  +'<p>This guidance is not a guarantee of enjoyment, allergen safety or checkout prices. Always check food labels.</p>'
  +'</details>';
}

function targetCount(kind){
  const days=state.days||14,f=kind==='veg'?state.vegFrequency:state.fishFrequency;
  const pw=kind==='veg'?(f==='often'?3:f==='some'?2:f==='low'?1:0):(f==='often'?2:f==='some'?1:f==='low'?.5:0);
  return Math.round(pw*(days/7))
}
function archiveCurrentPlan(){
  const prev=Array.isArray(state.plan)?state.plan.filter(Boolean):[];if(!prev.length)return;
  state.recentPlans=Array.isArray(state.recentPlans)?state.recentPlans:[];
  const key=prev.join('|');state.recentPlans=state.recentPlans.filter(p=>Array.isArray(p)&&p.join('|')!==key);
  state.recentPlans.unshift(prev.slice());state.recentPlans=state.recentPlans.slice(0,4)
}
function modelPackIncrement(need,ingredients,retailer){
  let delta=0;
  for(const [id,qty] of Object.entries(ingredients)){
    const p=P[id];if(!p||!Number.isFinite(qty)||qty<=0)continue;
    const have=Math.max(0,Number(state.pantry[id])||0),old=Math.max(0,(need[id]||0)-have),next=Math.max(0,(need[id]||0)+qty*pf()-have);
    delta+=(Math.ceil(next/p.pack)-Math.ceil(old/p.pack))*retailerItemPrice(id,retailer);
  }
  return delta;
}
function budgetSlotNeeds(days){
  const need={};
  for(let i=0;i<days;i++)for(const arr of [breakfast,lunch,snacks]){
    const slot=slotFor(arr,i);if(slot)add(need,effectiveIngredients(slot.i),pf());
  }
  return need;
}
function build({persist=true}={}){
  if(state.days===14&&!farefullyMayPlanFortnight()){
    state.days=7;
    showToast('A new fourteen-day plan requires Farefully Plus. Your seven-day plan is still free.');
  }
  archiveCurrentPlan();state.cookOnceLink=null;state.freezerDinner=null;state.plan=[];state.planGeneration=(state.planGeneration||0)+1;
  const allowed=allDinners().filter(m=>!hardBlocked(m)),pool=preferredDinnerPool(allowed);
  if(!pool.length){state.plan=[];state.basket={};state.need={};state.total=0;if(persist)save();showToast('No meals match every current dietary filter. Try adjusting the profile.');return}
  const used=new Set(),catCount={},styleCount={},vegTarget=targetCount('veg'),fishTarget=targetCount('fish');
  const dishLookup=new Map(pool.map(m=>[m.id,m]));
  const signature=preferenceSignature(),generation=state.planGeneration;
  const people=Math.max(1,state.adults+state.children);
  const ppCosts=pool.map(m=>cost(m)/people),minCost=Math.min(...ppCosts),maxCost=Math.max(...ppCosts),costRange=Math.max(.01,maxCost-minCost);
  const sharedNeed=state.priority==='budget'?budgetSlotNeeds(state.days):null;
  const modelRetailer=selectedRetailer();
  for(let i=0;i<state.days;i++){
    let candidates=pool.filter(m=>!used.has(m.id)&&!excessiveRepeat(m,i,state.plan,dishLookup));
    if(!candidates.length)candidates=pool.filter(m=>!excessiveRepeat(m,i,state.plan,dishLookup));
    if(!candidates.length)candidates=pool.filter(m=>!used.has(m.id));
    if(!candidates.length)candidates=pool.slice();
    const ranked=candidates.map(m=>{
      const protein=mealProtein(m),styles=mealStyles(m),r=state.ratings?.[m.id];let score=fitScore(m)+familyMenuBias(m);
      score-=(catCount[protein]||0)*(state.priority==='variety'?9:4);
      styles.forEach(k=>score-=(styleCount[k]||0)*(state.priority==='variety'?3:1.5));
      score-=weeklyVarietyPenalty(m,i,state.plan,dishLookup);
      if(protein==='Vegetarian')score+=(catCount['Vegetarian']||0)<vegTarget?9:-5;
      if(protein==='Fish')score+=(catCount['Fish']||0)<fishTarget?9:-5;
      if(i%7===6&&styles.includes('roast'))score+=10;
      const exposure=recentExposure(m.id);
      if(state.novelty==='adventurous')score-=exposure*9;
      else if(state.novelty==='balanced')score-=exposure*4;
      else if(state.novelty==='familiar'&&!(r==='love'||r==='good'))score-=exposure*1.5;
      if(state.priority==='budget'){
        const ppCost=cost(m)/people;score+=((maxCost-ppCost)/costRange)*18;
        // Full packs and pantry matter more than a theoretical per-serving price.
        score-=Math.min(32,modelPackIncrement(sharedNeed,effectiveIngredients(m.i),modelRetailer)*3);
      }else if(state.priority==='quick'){
        score+=m.t<=20?18:m.t<=30?10:m.t>45?-16:0;
      }else if(state.priority==='family'){
        score+=familiarCue(m)+(r==='love'?12:r==='good'?6:0);
      }
      score+=controlledVariation(m,i,generation,signature);
      return{m,score}
    }).sort((a,b)=>b.score-a.score);
    const pick=ranked[0].m;state.plan.push(pick.id);used.add(pick.id);
    if(sharedNeed)add(sharedNeed,effectiveIngredients(pick.i),pf());
    const protein=mealProtein(pick);catCount[protein]=(catCount[protein]||0)+1;
    mealStyles(pick).forEach(k=>styleCount[k]=(styleCount[k]||0)+1)
  }
  calc();
  reducePlanCost(pool,dishLookup,false);
  calc();
  if(persist)save()
}
// Work on complete basket prices; never relax dietary exclusions or dislike thresholds.
function reducePlanCost(pool,dishLookup,manual,goal=mealBudgetTarget(),protectLoved=false){
  let changes=0;
  for(let pass=0;pass<2&&state.total>goal;pass++){
    let improved=false;
    for(let i=0;i<state.plan.length&&state.total>goal;i++){
      const current=meal(i);if(!current)continue;
      const before=state.total,currentFit=fitScore(current);
      if((!manual||protectLoved)&&state.ratings?.[current.id]==='love')continue;
      // Estimate promising swaps cheaply before verifying complete basket prices.
      const base={...state.need};
      for(const [id,q] of Object.entries(effectiveIngredients(current.i)))base[id]=Math.max(0,(base[id]||0)-q*pf());
      const shop=selectedRetailer(),currentIncrement=modelPackIncrement(base,effectiveIngredients(current.i),shop);
      const currentVariety=weeklyVarietyPenalty(current,i,state.plan,dishLookup);
      const options=[];
      for(const cand of pool){
        if(state.plan.includes(cand.id)||fitScore(cand)<currentFit-14||excessiveRepeat(cand,i,state.plan,dishLookup))continue;
        if(weeklyVarietyPenalty(cand,i,state.plan,dishLookup)>currentVariety+(state.priority==='budget'||manual?14:8))continue;
        if(state.novelty==='adventurous'&&recentExposure(cand.id)>=3)continue;
        const modelSaving=currentIncrement-modelPackIncrement(base,effectiveIngredients(cand.i),shop);
        options.push({cand,modelSaving});
      }
      options.sort((a,b)=>b.modelSaving-a.modelSaving);
      let best=null;
      const old=state.plan[i];
      try{
        for(const {cand} of options.slice(0,12)){
          state.plan[i]=cand.id;calc();
          const saving=before-state.total;
          if(saving>.01&&(!best||saving>best.saving))best={id:cand.id,saving};
        }
      }finally{state.plan[i]=old;calc()}
      if(best){state.plan[i]=best.id;calc();changes++;improved=true}
    }
    if(!improved)break;
  }
  return changes;
}
let budgetRescuePreview=null;
function budgetRescueKey(){
  return JSON.stringify([active,state.plan,state.budget,state.extrasAllowance,state.packedLunchMode,state.personalPrices,state.pantry,state.checked,state.supermarket,state.loyaltyPricing,state.total,state.taste,state.ratings,state.dietPattern,state.avoidGroups,state.allergens,state.avoid,state.priority,state.novelty,state.maxTime,state.vegFrequency,state.fishFrequency,state.customRecipes,state.adults,state.children,state.paydayBackup,state.useWeeklyOffers,state.cookOnceLink,state.freezerDinner,state.freezerMeals]);
}
function previewBudgetRescue(){
  if(!state.plan.length||basketReviewLocked()){showToast('Finish or reset your collected shopping items before changing the meal plan.');return}
  calc();
  if(state.paydayBackup){showToast('Restore your regular plan before comparing additional swaps.');return}
  const original=state.plan.slice(),before=state.total,key=budgetRescueKey();
  const pool=preferredDinnerPool(allDinners().filter(m=>!hardBlocked(m))),lookup=new Map(pool.map(m=>[m.id,m]));
  let candidate,after;
  try{const within=before<=mealBudgetTarget();reducePlanCost(pool,lookup,true,within?0:mealBudgetTarget(),within);candidate=state.plan.slice();after=state.total}
  finally{state.plan=original;calc()}
  budgetRescuePreview=after<before?{key,candidate,before,after,changed:candidate.filter((id,i)=>id!==original[i]).length}:null;
  renderBudgetRescue();
  if(!budgetRescuePreview)showToast('No cheaper suitable dinner swaps found. Check pantry amounts or review the budget.');
}
function applyBudgetRescue(){
  if(basketReviewLocked()||state.paydayBackup||!budgetRescuePreview||budgetRescuePreview.key!==budgetRescueKey()){budgetRescuePreview=null;renderBudgetRescue();showToast('Your plan changed. Check for savings again.');return}
  const preview=budgetRescuePreview,old=state.plan.slice(),before=state.total;
  if(preview.candidate.some(id=>{const m=allDinners().find(x=>x.id===id);return !m||hardBlocked(m)})){budgetRescuePreview=null;renderBudgetRescue();showToast('Meal preferences changed. Check again.');return}
  state.plan=preview.candidate.slice();calc();budgetRescuePreview=null;
  if(state.total>=before){state.plan=old;calc();render();showToast('Prices changed; your original plan was kept.');return}
  const saving=before-state.total;save();render();showToast('Estimated basket reduced by '+money(saving));
}
function renderBudgetRescue(){
  const panel=document.getElementById('budgetRescuePanel'),msg=document.getElementById('budgetRescueMessage'),btn=document.getElementById('applyBudgetRescue'),find=document.getElementById('previewBudgetRescue');
  if(!panel||!msg||!btn||!find)return;
  panel.hidden=!state.plan.length;
  if(budgetRescuePreview&&budgetRescuePreview.key!==budgetRescueKey())budgetRescuePreview=null;
  const gap=state.total-mealBudgetTarget(),collected=basketReviewLocked();
  find.disabled=collected||!!state.paydayBackup;
  find.textContent=gap>0?'Find cheaper swaps':'Look for extra savings';
  btn.hidden=!budgetRescuePreview;
  msg.textContent=budgetRescuePreview?'Estimated saving '+money(budgetRescuePreview.before-budgetRescuePreview.after)+' by changing '+budgetRescuePreview.changed+' dinner(s). New food basket: '+money(budgetRescuePreview.after)+'. '+(budgetRescuePreview.after<=mealBudgetTarget()?'Within the meal budget estimate.':'Still '+money(budgetRescuePreview.after-mealBudgetTarget())+' above the meal budget.'):collected?'Shopping is in progress. Reset collected items before changing meals.':gap>0?'Your food basket is '+money(gap)+' above the money available for meals. Check for cheaper suitable swaps without changing your plan.':'Your current food basket estimate fits the available meal budget. You can still compare extra savings without replacing favourite dinners. Actual prices may differ.';
  if(state.paydayBackup)msg.textContent='Restore your regular plan before comparing additional swaps.';
  if(budgetRescuePreview){const byId=new Map(allDinners().map(m=>[m.id,m.n]));const swaps=budgetRescuePreview.candidate.map((id,i)=>id===state.plan[i]?null:'Day '+(i+1)+': '+(byId.get(state.plan[i])||'Dinner')+' → '+(byId.get(id)||'Dinner')).filter(Boolean);msg.textContent+=' Proposed changes: '+swaps.join('; ')+'.';}
}
let paydayPreview=null;
function paydayKey(){return JSON.stringify([budgetRescueKey(),state.adults,state.children,state.days,state.customRecipes,state.paydayBackup,state.useWeeklyOffers,state.planGeneration])}
function paydayHasAllocations(){return !!state.cookOnceLink||!!state.freezerDinner}
function paydayCanChange(){return state.setupComplete&&state.tasteComplete&&state.dietComplete&&!state.trolley&&!paydayHasAllocations()&&!Object.values(state.checked||{}).some(Boolean)}
function paydayBackup(){return state.paydayBackup||{days:state.days,budget:state.budget,extrasAllowance:state.extrasAllowance,priority:state.priority,plan:state.plan.slice()}}
function createPaydayPreview(days,cash,reserve){
  if(!paydayCanChange()||!Number.isInteger(days)||days<1||days>7||!Number.isFinite(cash)||cash<0||cash>5000||!Number.isFinite(reserve)||reserve<0||reserve>cash)return null;
  const original=state,key=paydayKey(),backup=paydayBackup();
  try{
    state=JSON.parse(JSON.stringify(original));
    state.paydayBackup=backup;state.days=days;state.budget=Math.round(cash*100)/100;state.extrasAllowance=normaliseExtrasAllowance(reserve);state.priority='budget';state.checked={};
    build({persist:false});
    if(state.plan.length!==days)return null;
    const missingSlots=[];
    for(const [name,arr] of [['breakfast',breakfast],['lunch',lunch],['snack',snacks]])if(Array.from({length:days},(_,i)=>i).some(i=>!slotFor(arr,i)))missingSlots.push(name);
    return {key,days,cash:state.budget,reserve:state.extrasAllowance,plan:state.plan.slice(),names:state.plan.map((_,i)=>meal(i).n),combined:wholeShopBudgetEstimate(state.total,state.extrasAllowance,state.budget).combined,missingSlots};
  }finally{state=original}
}
function planBRemaining(total,spent){
  if(typeof total!=='string'||typeof spent!=='string'||!total.trim()||!spent.trim())return null;
  const t=actualPennies(total),s=actualPennies(spent);
  if(t===null||s===null||t>500000||s>500000)return null;
  return Math.max(0,t-s)/100;
}
function previewPlanB(){
  const total=document.getElementById('ffPlanBTotal'),spent=document.getElementById('ffPlanBSpent'),status=document.getElementById('ffPlanBStatus'),cash=document.getElementById('paydayCash');
  if(!total||!spent||!status||!cash)return;
  paydayPreview=null;renderPayday();
  const remaining=planBRemaining(total.value,spent.value);
  if(remaining===null){status.textContent='Enter the revised budget and amount paid, in pounds and pence.';return}
  if(!paydayCanChange()){status.textContent='Finish or reset your current shop and complete household setup first.';return}
  cash.value=remaining.toFixed(2);
  status.textContent=money(remaining)+' remains for the selected days. '+(Number(spent.value)>Number(total.value)?'Your recorded spending already exceeds the revised budget. ':'')+'The preview uses only the pantry quantities you have confirmed and estimated new purchases.';
  previewPayday();
}
{const button=document.getElementById('ffPlanBPreview');if(button)button.addEventListener('click',previewPlanB);for(const id of ['ffPlanBTotal','ffPlanBSpent','paydayDays','paydayCash','paydayReserve']){const input=document.getElementById(id);if(input)input.addEventListener('input',()=>{paydayPreview=null;const status=document.getElementById('ffPlanBStatus');if(status)status.textContent='';renderPayday();});}}
function previewPayday(){
  const day=document.getElementById('paydayDays'),cash=document.getElementById('paydayCash'),reserve=document.getElementById('paydayReserve');
  if(!paydayCanChange()||!cash.value.trim()){showToast('Finish setup, reset collected items and enter available cash.');return}
  paydayPreview=createPaydayPreview(Number(day.value),Number(cash.value),Number(reserve.value));renderPayday();
  if(!paydayPreview)showToast('Enter valid cash and a reserve no larger than the budget. A suitable plan may not be available.');
}
function paydayWithinBudget(p){return !!p&&Number.isFinite(p.combined)&&Number.isFinite(p.cash)&&Math.round(p.combined*100)<=Math.round(p.cash*100)&&Array.isArray(p.missingSlots)&&p.missingSlots.length===0}
function applyPaydayPreview(){
  if(!paydayPreview||paydayPreview.key!==paydayKey()||!paydayCanChange()){paydayPreview=null;renderPayday();showToast('Your household changed. Preview again.');return}
  const p=paydayPreview,original=state,backup=paydayBackup();
  if(!paydayWithinBudget(p)){showToast('This preview is over budget or incomplete. Try fewer days, check your pantry or adjust the reserve.');return}
  if(p.plan.some(id=>{const m=allDinners().find(x=>x.id===id);return !m||hardBlocked(m)})){paydayPreview=null;renderPayday();showToast('Meal preferences changed. Preview again.');return}
  try{
    state=JSON.parse(JSON.stringify(original));
    state.paydayBackup=backup;state.cookOnceLink=null;state.freezerDinner=null;state.days=p.days;state.budget=p.cash;state.extrasAllowance=p.reserve;state.priority='budget';state.plan=p.plan.slice();state.checked={};calc();
    if(wholeShopBudgetEstimate(state.total,state.extrasAllowance,state.budget).combined>Math.min(p.combined,p.cash)+.005){state=original;paydayPreview=null;renderPayday();showToast('The estimate increased. Preview again.');return}
  }catch(err){state=original;throw err}
  paydayPreview=null;save();render();go('plan');showToast('Payday plan applied. Your usual plan is saved.');
}
function restoreRegularPlan(){
  if(!state.paydayBackup||!paydayCanChange()){showToast('Reset collected items before returning to your usual plan.');return}
  const b=state.paydayBackup;
  if(b.plan.some(id=>{const m=allDinners().find(x=>x.id===id);return !m||hardBlocked(m)})){showToast('Previous meals no longer match your preferences. Build a new weekly plan in setup.');return}
  state.days=b.days;state.budget=b.budget;state.extrasAllowance=normaliseExtrasAllowance(b.extrasAllowance);state.priority=b.priority||'balance';state.plan=b.plan.slice();state.paydayBackup=null;state.checked={};paydayPreview=null;calc();save();render();showToast('Usual plan restored with current pantry and prices.');
}
function renderPayday(){
  const msg=document.getElementById('paydayMessage'),apply=document.getElementById('applyPayday'),restore=document.getElementById('restoreRegularPlan'),find=document.getElementById('previewPayday'),list=document.getElementById('paydayMealList');
  if(!msg||!apply||!restore||!find||!list)return;
  if(paydayPreview&&paydayPreview.key!==paydayKey())paydayPreview=null;
  const p=paydayPreview;
  find.disabled=!paydayCanChange();restore.hidden=!state.paydayBackup;restore.disabled=!paydayCanChange();apply.hidden=!paydayWithinBudget(p);
  list.textContent=p?p.names.map((n,i)=>'Day '+(i+1)+': '+n).join(' · '):'';
  msg.textContent=p?money(p.combined)+' estimated for '+p.days+' day(s), including reserve. '+(p.combined>p.cash?money(p.combined-p.cash)+' above your cash target. This plan is not within budget.':money(p.cash-p.combined)+' left in your cash target (estimated).')+(p.missingSlots.length?' No suitable '+p.missingSlots.join(', ')+' suggestions; these are not included in the estimate.':' Includes planned breakfast, lunch, dinner and snacks.')+' Prices and availability may vary.':!paydayCanChange()?(paydayHasAllocations()?'Resolve reserved leftover lunches or freezer dinners before replacing your plan.':'Finish setup or reset collected items to change plans.'):state.paydayBackup?'Payday Mode is active. Your usual plan is saved.':'Choose days and cash available. Preview before replacing your current plan.';
  if(p){apply.textContent='Use this plan';if(!paydayWithinBudget(p))msg.textContent+=' A complete plan within your cash target could not be found. Try fewer days, update your pantry or adjust your reserve. Your usual plan is unchanged.';}
}
function rebuildPlan(){build();render();go('plan');showToast('Fresh plan built from your current preferences')}
function calc(){
  const need={},f=pf(),linked=ffCookOnceValidLinks(),frozen=ffFreezerValidDinners();
  for(let i=0;i<state.plan.length;i++){
    add(need,ffCookOnceDayNeed(i,f,linked,frozen));
  }
  state.need=need;let b={};
  for(const[k,q]of Object.entries(need)){
    const have=state.pantry[k]||0,buy=Math.max(0,q-have);if(!buy||!P[k])continue;
    const p=P[k],packs=Math.ceil(buy/p.pack);b[k]={packs,line:0,have:Math.min(q,have),live:false}
  }
  state.basket=b;
  if(!RETAILERS[state.supermarket])state.autoRetailer=chooseAutoRetailer(b);
  const retailer=selectedRetailer();
  const h=quoteForRetailer(retailer);
  for(const d of h.details){const row=state.basket[d.id];if(!row)continue;row.line=d.cost;row.live=d.live;row.personal=!!d.personal;if(d.live){row.liveQuote=d.quote;row.packs=d.quote.items.reduce((sum,x)=>sum+x.packs,0);}else row.packs=d.packs;}
  state.total=h.total;state.liveCoverage={matched:h.matched,eligible:h.eligible,personal:h.personal,modelled:h.modelled};
}function planEmptyMessage(matchingDinners){
 if(!state.setupComplete||!state.tasteComplete||!state.dietComplete){
   return '<div class="card" style="padding:18px"><b>Your meal plan is nearly ready</b><div class="small" style="margin-top:6px">Finish your household preferences first. Farefully will then build your dinners.</div><button type="button" class="soft" style="margin-top:12px" data-ff-action="open-household-setup">Finish household setup</button></div>';
 }
 if(matchingDinners>0){
   return '<div class="card" style="padding:18px"><b>Your meal plan has not appeared yet</b><div class="small" style="margin-top:6px">There are '+matchingDinners+' dinner recipes compatible with your saved rules. This is a planning or loading issue, not a reason to relax your food exclusions.</div><button type="button" class="soft" style="margin-top:12px" data-ff-action="reload-saved-plan">Reload saved plan</button> <button type="button" class="soft" style="margin-top:12px" data-ff-action="recover-missing-plan">Build a fresh plan</button></div>';
 }
 return '<div class="card" style="padding:18px"><b>No dinners match every hard exclusion</b><div class="small" style="margin-top:6px">Your strict “Never suggest”, dietary and allergen rules are still respected. Review household settings to see which requirements could be adjusted. “Not keen” foods are preferences, not exclusions.</div><button type="button" class="soft" style="margin-top:12px" data-ff-action="open-household-setup">Review household settings</button></div>';
}
function renderPackedLunchMode(){
 const el=document.getElementById('ffPackedLunchMode'),out=document.getElementById('ffPackedLunchStatus');if(!el||!out)return;
 el.checked=state.packedLunchMode===true;el.disabled=!!state.trolley||!!state.paydayBackup||Object.values(state.checked||{}).some(Boolean)||!state.plan.length;
 const count=state.plan.reduce((n,_,i)=>n+(slotFor(lunch,i)?1:0),0);
 out.textContent=state.packedLunchMode?count+' of '+state.plan.length+' days have a compatible packed-lunch suggestion. '+(count<state.plan.length?'Missing lunches are not included in the basket. ':'')+'These replace ordinary planned lunches, not add another meal.':'Standard lunch suggestions are included in your existing grocery basket.';
 if(el.disabled)out.textContent+=' Finish or reset current shopping, or restore your usual plan, before changing lunch mode.';
}
function setPackedLunchMode(enabled){
 if(!active||!state.plan.length||state.trolley||state.paydayBackup||Object.values(state.checked||{}).some(Boolean)){renderPackedLunchMode();return;}
 state.packedLunchMode=enabled===true;if(state.packedLunchMode)state.cookOnceLink=null;budgetRescuePreview=null;paydayPreview=null;calc();save();render();showToast('Lunch choices and shopping basket updated.');
}
{const el=document.getElementById('ffPackedLunchMode');if(el)el.addEventListener('change',()=>setPackedLunchMode(el.checked));}
function basketReviewRows(basket=state.basket,need=state.need,pantry=state.pantry){
 const rows=[];
 for(const [id,row] of Object.entries(basket||{})){
  const p=P[id],cost=Number(row?.line),required=Math.max(0,(Number(need?.[id])||0)-Math.max(0,Number(pantry?.[id])||0));
  if(!p||!Number.isFinite(cost)||cost<0||!required)continue;
  const items=row.live&&Array.isArray(row.liveQuote?.items)?row.liveQuote.items:null;
  let purchased=items?.length?items.reduce((sum,x)=>sum+Number(x.packs)*Number(x.row?._qty||parsePackQuantity(x.row?.packSize,p.u,liveProductName(x.row))),0):Number(row.packs)*Number(p.pack);
  if(!Number.isFinite(purchased)||purchased<required-.00001)purchased=null;
  const surplus=purchased===null?null:Math.max(0,purchased-required);
  const dinnerIndex=state.plan.map((_,i)=>({i,qty:Number(effectiveIngredients(meal(i)?.i)[id])||0})).filter(x=>x.qty>0).sort((a,b)=>b.qty-a.qty)[0]?.i??null;
  rows.push({id,cost,required,purchased,surplus,unusedValue:surplus===null||!purchased?0:cost*surplus/purchased,dinnerIndex,live:!!row.live,personal:!!row.personal});
 }
 return rows.sort((a,b)=>b.cost-a.cost||a.id.localeCompare(b.id));
}
function surplusMealOptions(rows=basketReviewRows()){
 const stock=Object.fromEntries(rows.filter(r=>r.surplus!==null&&Number.isFinite(r.surplus)&&r.surplus>.01&&P[r.id]).map(r=>[r.id,r.surplus]));
 if(!Object.keys(stock).length)return [];
 const shop=selectedRetailer();
 return allDinners().map(m=>{
  const quote=cupboardMealQuote(m,shop,stock);if(!quote)return null;
  const used=Object.entries(effectiveIngredients(m.i)).map(([id,q])=>({id,qty:Math.min(stock[id]||0,q*pf())})).filter(x=>x.qty>.01);
  if(!used.length)return null;
  return {...quote,used};
 }).filter(Boolean).sort((a,b)=>a.total-b.total||b.used.length-a.used.length||b.covered-a.covered||b.fit-a.fit||a.name.localeCompare(b.name)).slice(0,5);
}
function renderSurplusIdeas(rows){
 const out=document.getElementById('ffSurplusIdeas');if(!out)return;
 if(!state.plan.length){out.textContent='Build a plan to see ideas for spare ingredients.';return;}
 const choices=surplusMealOptions(rows);
 if(!choices.length){out.textContent='No compatible reuse ideas found for the estimated spare packs.';return;}
 out.innerHTML=choices.map(x=>'<div class="ff-review-row"><div><b>'+esc(x.name)+'</b><div class="small">Could use '+x.used.map(y=>esc(P[y.id].n)+' ('+esc(fmtQty(y.id,y.qty))+')').join(', ')+'</div><div class="small">'+x.covered+' of '+x.count+' ingredient lines fully covered by spare quantities</div></div><div><b>'+money(x.total/100)+'</b><div class="small">model top-up</div><button type="button" class="soft" data-ff-action="open-cupboard-recipe" data-meal-id="'+esc(x.id)+'">View recipe</button></div></div>').join('');
}
function receiptComparison(row){
 if(!row||!validPennies(row.actual)||!validPennies(row.budget)||!validPennies(row.estimate))return null;
 return {actual:row.actual,budget:row.budget,estimate:row.estimate,budgetDifference:row.budget-row.actual,estimateDifference:row.estimate-row.actual};
}
function recordedSpendSummary(rows,now=Date.now()){
 const current={count:0,total:0},previous={count:0,total:0},day=86400000;
 if(!Number.isFinite(now))return {current,previous};
 for(const x of normaliseReceipts(rows)){const t=Date.parse(x.date);if(!Number.isFinite(t)||t>now)continue;const age=now-t;const bucket=age<28*day?current:age<56*day?previous:null;if(bucket){bucket.count++;bucket.total+=x.actual;}}
 return {current,previous};
}
function renderRecordedSpend(){
 const out=document.getElementById('ffRecordedSpend');if(!out)return;
 const {current,previous}=recordedSpendSummary(state.receiptHistory);
 const show=x=>x.count?money(x.total/100)+' · '+x.count+' recorded shop(s)':'No recorded shops';
 out.textContent='Last 28 days: '+show(current)+' | Previous 28 days: '+show(previous)+'. Only recorded shopping is included; missing receipts, household changes and different shop sizes affect comparisons.';
}
function renderReceiptComparison(){
 renderRecordedSpend();
 const out=document.getElementById('ffReceiptComparison');if(!out)return;
 const x=receiptComparison((state.receiptHistory||[])[0]);
 if(!x){out.textContent='Record your final checkout total to compare it with your starting estimate and budget.';return;}
 const delta=(n,label)=>n===0?'Matches '+label:money(Math.abs(n)/100)+(n>0?' below ':' above ')+label;
 out.innerHTML='<div class="ff-review-row"><b>Last recorded checkout</b><b>'+money(x.actual/100)+'</b></div><div class="ff-review-row"><span>Starting budget · '+money(x.budget/100)+'</span><b>'+esc(delta(x.budgetDifference,'budget'))+'</b></div><div class="ff-review-row"><span>Starting estimate · '+money(x.estimate/100)+'</span><b>'+esc(delta(x.estimateDifference,'estimate'))+'</b></div>';
}
function basketReviewLocked(){return !!state.trolley||Object.values(state.checked||{}).some(Boolean)}
function renderBasketReview(){
 const cost=document.getElementById('ffCostDrivers'),surplus=document.getElementById('ffPackSurplus'),note=document.getElementById('ffReviewNote');if(!cost||!surplus||!note)return;
 const rows=basketReviewRows(),locked=basketReviewLocked();renderSurplusIdeas(rows);
 if(!rows.length){cost.innerHTML='No grocery purchases to review yet.';surplus.innerHTML='No purchased packs to review.';note.textContent='Build a plan to see your estimated costs.';return;}
 cost.innerHTML=rows.slice(0,5).map(r=>'<div class="ff-review-row"><div><b>'+esc(P[r.id].n)+'</b><div class="small">'+(r.personal?'Your recorded pack price':r.live?'Recent product match':'Benchmark estimate')+'</div></div><div><b>'+money(r.cost)+'</b>'+(r.dinnerIndex!==null?'<button type="button" class="soft" data-ff-review-swap="'+r.dinnerIndex+'" '+(locked?'disabled':'')+'>Compare swaps</button>':'')+'</div></div>').join('');
 const spare=rows.filter(r=>r.surplus!==null&&r.surplus>.01).sort((a,b)=>b.unusedValue-a.unusedValue).slice(0,5);
 surplus.innerHTML=spare.length?spare.map(r=>'<div class="ff-review-row"><div><b>'+esc(P[r.id].n)+'</b><div class="small">'+esc(fmtQty(r.id,r.required))+' needed · '+esc(fmtQty(r.id,r.purchased))+' to buy</div></div><b>'+esc(fmtQty(r.id,r.surplus))+' spare</b></div>').join(''):'No estimated spare pack quantities identified.';
 note.textContent=locked?'Shopping is underway. Finish or reset your shop before changing meals.':'Compare swaps for a dinner using an expensive ingredient. Alternatives are ranked by the estimated change in the whole basket, not just recipe price.';
}
{const el=document.getElementById('ffBasketReview');if(el)el.addEventListener('click',event=>{const b=event.target.closest?.('[data-ff-review-swap]');if(!b||basketReviewLocked())return;const i=Number(b.dataset.ffReviewSwap);if(Number.isInteger(i)&&i>=0&&i<state.plan.length)openSwap(i,true);});}
function personalPriceEditor(){
 const storeField=document.getElementById('ffPriceRetailer'),item=document.getElementById('ffPriceIngredient'),pack=document.getElementById('ffPricePack'),price=document.getElementById('ffPersonalPrice'),list=document.getElementById('ffPersonalPriceList'),btn=document.getElementById('ffSavePersonalPrice');
 if(!storeField||!item||!pack||!price||!list||!btn)return;
 if(!storeField.options?.length){storeField.innerHTML=Object.keys(RETAILERS).map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');storeField.value=selectedRetailer();}
 if(!item.options?.length){item.innerHTML=Object.keys(P).sort((a,b)=>P[a].n.localeCompare(P[b].n)).map(id=>'<option value="'+esc(id)+'">'+esc(P[id].n)+'</option>').join('');}
 const p=P[item.value],locked=basketReviewLocked();
 pack.textContent=p?'Price for exactly '+shoppingPackLabel(item.value,p.pack,p.u)+'. Do not enter a different pack size.':'Choose an ingredient.';
 btn.disabled=locked||!p;price.disabled=locked;
 const rows=normalisePersonalPrices(state.personalPrices);
 list.innerHTML=rows.length?rows.filter(x=>x.retailer===storeField.value).map(x=>'<div class="ff-review-row"><div><b>'+esc(P[x.id].n)+'</b><div class="small">'+esc(shoppingPackLabel(x.id,x.pack,x.unit))+' · '+(personalPackPrice(x.id,x.retailer)===null?'Expired; estimate reverted':esc(x.date.slice(0,10)))+'</div></div><div><b>'+money(x.pennies/100)+'</b><button type="button" class="soft" data-ff-remove-price="'+esc(x.id)+'" '+(locked?'disabled':'')+'>Remove</button></div></div>').join('')||'No saved prices for this supermarket.':'No personal prices saved.';
}
function savePersonalPackPrice(retailer,id,pennies,date=new Date().toISOString()){
 if(!Object.hasOwn(RETAILERS,retailer)||!Object.hasOwn(P,id)||!Number.isSafeInteger(pennies)||pennies<1||pennies>50000)return false;
 const row={retailer,id,pennies,pack:P[id].pack,unit:P[id].u,date};
 const clean=normalisePersonalPrices([row,...(state.personalPrices||[]).filter(x=>x.retailer!==retailer||x.id!==id)]);
 if(!clean.some(x=>x.retailer===retailer&&x.id===id))return false;
 state.personalPrices=clean;return true;
}
{const form=document.getElementById('ffPersonalPriceForm');if(form){
 form.addEventListener('change',event=>{if(['ffPriceRetailer','ffPriceIngredient'].includes(event.target.id)){document.getElementById('ffPricePackConfirm').checked=false;document.getElementById('ffPersonalPrice').value='';}personalPriceEditor();});
 form.addEventListener('submit',event=>{event.preventDefault();if(!active||basketReviewLocked())return;const field=document.getElementById('ffPersonalPrice'),confirm=document.getElementById('ffPricePackConfirm');if(!confirm?.checked||!savePersonalPackPrice(document.getElementById('ffPriceRetailer').value,document.getElementById('ffPriceIngredient').value,actualPennies(field.value))){showToast('Enter a valid price and confirm the exact pack size.');return;}field.value='';confirm.checked=false;budgetRescuePreview=null;paydayPreview=null;OFFER_CACHE.key='';save();render();showToast('Personal price saved for your household.');});
 form.addEventListener('click',event=>{const b=event.target.closest?.('[data-ff-remove-price]');if(!b||!active||basketReviewLocked())return;const shop=document.getElementById('ffPriceRetailer').value;state.personalPrices=(state.personalPrices||[]).filter(x=>x.retailer!==shop||x.id!==b.dataset.ffRemovePrice);budgetRescuePreview=null;paydayPreview=null;OFFER_CACHE.key='';save();render();});
}}
function householdFavourites(){
 return allDinners().filter(m=>state.ratings?.[m.id]==='love'&&!hardBlocked(m)).sort((a,b)=>a.n.localeCompare(b.n));
}
function replaceWithFavourite(id,index){
 if(!active||basketReviewLocked()||state.paydayBackup||!Number.isInteger(index)||index<0||index>=state.plan.length||state.plan.includes(id)||!householdFavourites().some(m=>m.id===id))return false;
 state.plan[index]=id;budgetRescuePreview=null;paydayPreview=null;calc();save();render();return true;
}
function renderFavourites(){
 const out=document.getElementById('ffFavouriteList'),day=document.getElementById('ffFavouriteDay'),note=document.getElementById('ffFavouriteNote');if(!out||!day||!note)return;
 const list=householdFavourites(),locked=basketReviewLocked()||!!state.paydayBackup||!state.plan.length;
 const previous=day.value;day.innerHTML='<option value="">Choose a dinner to replace</option>'+state.plan.map((_,i)=>'<option value="'+i+'">Day '+(i+1)+' · '+esc(meal(i)?.n||'Dinner')+'</option>').join('');
 if(previous!==''&&state.plan[Number(previous)])day.value=previous;
 day.disabled=locked;
 note.textContent=locked?'Build a plan or finish your active shop and restore your regular plan before replacing a dinner. You can still view recipes.':'Choose a dinner to replace. Farefully will update the shopping basket only when you confirm.';
 out.innerHTML=list.length?list.map(m=>'<div class="ff-review-row"><div><b>'+esc(m.n)+'</b><div class="small">'+m.t+' min'+(state.plan.includes(m.id)?' · Already planned':'')+'</div></div><div><button type="button" class="soft" data-ff-favourite-view="'+esc(m.id)+'">View recipe</button><button type="button" class="soft" data-ff-favourite-use="'+esc(m.id)+'" '+(locked||state.plan.includes(m.id)?'disabled':'')+'>Use in plan</button></div></div>').join(''):'Rate a suitable recipe “Loved it” to find it here next week. Favourites that no longer meet your saved exclusions are hidden.';
}
{const panel=document.getElementById('ffFavourites');if(panel)panel.addEventListener('click',event=>{
 const view=event.target.closest?.('[data-ff-favourite-view]'),use=event.target.closest?.('[data-ff-favourite-use]');
 if(view){const m=householdFavourites().find(x=>x.id===view.dataset.ffFavouriteView);if(m)showRecipe(m);return;}
 if(!use)return;const day=document.getElementById('ffFavouriteDay'),raw=day.value,id=use.dataset.ffFavouriteUse;
 if(raw===''||!Number.isInteger(Number(raw))){showToast('Choose the dinner you want to replace first.');return;}
 const m=householdFavourites().find(x=>x.id===id),old=meal(Number(raw));
 if(!m||!old||basketReviewLocked()||state.paydayBackup||state.plan.includes(id))return;
 if(!window.confirm('Replace '+old.n+' with '+m.n+'? Your shopping estimate may change.'))return;
 if(replaceWithFavourite(id,Number(raw))){showToast('Favourite added to your plan.');}else showToast('This favourite is no longer available for this plan.');
});}

 // Cook-once proposals change the saved plan only after explicit confirmation.
 // Reviewed recipes only; do not use a general batch-cook badge as a safety decision.
 const FF_COOK_ONCE_REVIEWED=new Set(['lentilbolo','lentilpie','butterbeanpotstew','chickpeapasta','chickenvegsoup','bolognese','cottage']);
 let ffCookOnceRequest=0,ffCookOnceCandidate=null;
 function ffCookOnceSourceValid(m){return !!m&&FF_COOK_ONCE_REVIEWED.has(m.id)&&!m.custom&&!hardBlocked(m)&&!Object.keys(m.i).some(k=>adaptIngredient(k)!==k)&&!Object.keys(effectiveIngredients(m.i)).some(k=>!P[k]||/rice/i.test(k));}
 function ffCookOnceValidLink(raw=state.cookOnceLink){
   if(!raw||state.packedLunchMode||state.paydayBackup||!Number.isInteger(raw.from)||raw.from<0||raw.to!==raw.from+1||raw.to>=state.plan.length||raw.generation!==state.planGeneration||raw.factor!==pf())return null;
   const m=meal(raw.from),l=slotFor(lunch,raw.to);
   if(!ffCookOnceSourceValid(m)||m.id!==raw.recipeId||!l||JSON.stringify(effectiveIngredients(m.i))!==raw.dinnerKey||JSON.stringify([l.n,effectiveIngredients(l.i)])!==raw.lunchKey)return null;
   return raw;
 }
 function ffCookOnceStoredLinks(raw=state?.cookOnceLink){return Array.isArray(raw)?raw.slice(0,7):raw?[raw]:[];}
 function ffCookOnceValidLinks(raw=state?.cookOnceLink){
   if(!state)return [];
   const frozen=ffFreezerValidDinners(),from=new Set(),to=new Set(),out=[];
   for(const row of ffCookOnceStoredLinks(raw)){
     const link=ffCookOnceValidLink(row);
     if(!link||frozen.some(x=>x.day===link.from)||from.has(link.from)||to.has(link.to))continue;
     from.add(link.from);to.add(link.to);out.push(link);
   }
   return out.sort((a,b)=>a.from-b.from);
 }
 // Membership gates new multi-link creation; already saved allocations remain
 // intact on expiry so an active shopping list is not unexpectedly changed.
 function ffCookOnceLimit(){return FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true?Math.min(7,Math.max(1,state.plan.length-1)):1;}
 function ffCookOnceDayNeed(day,f=pf(),links=ffCookOnceValidLinks(),frozen=ffFreezerValidDinners()){
   const rows=Array.isArray(links)?links:links?[links]:[];
   const need={};for(const arr of [breakfast,snacks]){const m=slotFor(arr,day);if(m)add(need,effectiveIngredients(m.i),f);}
   const l=slotFor(lunch,day),m=meal(day);
   if(l&&!rows.some(x=>x.to===day))add(need,effectiveIngredients(l.i),f);
   const frozenRows=Array.isArray(frozen)?frozen:frozen?[frozen]:[];
   if(m&&!frozenRows.some(x=>x.day===day))add(need,effectiveIngredients(m.i),f*(rows.some(x=>x.from===day)?2:1));
   return need;
 }
 function ffCookOnceLunch(day){const link=ffCookOnceValidLinks().find(x=>x.to===day);return link?meal(link.from):slotFor(lunch,day);}
 function ffCookOncePlanLunch(day){const link=ffCookOnceValidLinks().find(x=>x.to===day);return link?'Reserved '+meal(link.from).n+' from day '+(link.from+1):safeSlotName(slotFor(lunch,day));}
 function ffCookOnceMakeLink(proposal){const m=meal(proposal.from),l=slotFor(lunch,proposal.to);return {from:proposal.from,to:proposal.to,recipeId:m.id,generation:state.planGeneration,factor:pf(),dinnerKey:JSON.stringify(effectiveIngredients(m.i)),lunchKey:JSON.stringify([l.n,effectiveIngredients(l.i)])};}
 function ffCookOncePreviewKey(){return JSON.stringify([budgetRescueKey(),state.planGeneration,selectedRetailer(),state.liveCoverage,state.need]);}
 function ffCookOnceApply(){
   const p=ffCookOnceCandidate;if(!p||!ffCookOnceAvailable()||p.key!==ffCookOncePreviewKey()||!p.links.length||p.links.length>ffCookOnceLimit()||ffCookOnceValidLinks(p.links).length!==p.links.length){ffCookOnceRender();showToast('Your plan changed. Compare leftovers again.');return;}
   const shop=selectedRetailer(),before=Math.round(hybridQuote(shop).total*100),old=state.cookOnceLink;
   state.cookOnceLink=p.links.length===1?p.links[0]:p.links;calc();
   const after=Math.round(hybridQuote(shop).total*100);
   if(after>=before||after!==p.estimatedPennies){state.cookOnceLink=old;calc();render();showToast('Prices changed. Your original plan was kept.');return;}
   budgetRescuePreview=null;paydayPreview=null;ffCookOnceCandidate=null;save();render();showToast(p.links.length+' leftover lunch allocation(s) applied; basket updated.');
 }
 function ffCookOnceRemove(){if(!active||basketReviewLocked()||!state.cookOnceLink)return;state.cookOnceLink=null;budgetRescuePreview=null;paydayPreview=null;calc();save();render();showToast('Original lunches restored.');}
 function ffCookOnceAvailable(){return !!active&&state.plan.length>1&&!state.packedLunchMode&&!state.paydayBackup&&!state.cookOnceLink&&!basketReviewLocked();}
 function ffCookOnceDays(){
   const scale=m=>{const out={};if(m)add(out,effectiveIngredients(m.i),pf());return out;};
   const frozen=ffFreezerValidDinners();
   return state.plan.map((_,i)=>{
     const m=frozen.some(x=>x.day===i)?null:meal(i),l=slotFor(lunch,i),other={};
     add(other,scale(slotFor(breakfast,i)));add(other,scale(slotFor(snacks,i)));
     return {dinner:m?{id:m.id,ingredients:scale(m)}:null,lunch:l?{ingredients:scale(l)}:null,other};
   });
 }
 function ffCookOnceSources(){
   return state.plan.map((_,i)=>meal(i)).filter(ffCookOnceSourceValid).map(m=>m.id);
 }
 function ffCookOnceRender(){
   ffCookOnceRequest++;ffCookOnceCandidate=null;
   const btn=document.getElementById('ffCookOncePreview'),out=document.getElementById('ffCookOnceOutput'),apply=document.getElementById('ffCookOnceApply'),remove=document.getElementById('ffCookOnceRemove');
   if(!btn||!out||!apply||!remove)return;
   apply.hidden=true;const links=ffCookOnceValidLinks();remove.hidden=!links.length;remove.disabled=basketReviewLocked();btn.disabled=!ffCookOnceAvailable();
   if(links.length){out.innerHTML='<p><b>'+links.length+' linked lunch'+(links.length===1?'':'es')+'</b></p><ul>'+links.map(link=>'<li>Day '+(link.from+1)+': cook two batches of '+esc(meal(link.from).n)+'; reserve one for day '+(link.to+1)+' lunch.</li>').join('')+'</ul><p class="small">Basket includes both batches and excludes replaced lunches. Cool promptly, refrigerate within two hours, use the next day and reheat once until steaming throughout. Discard if storage is uncertain.</p>';return;}
   out.textContent=btn.disabled?'Build a regular plan with home lunches, and finish any active shop before comparing leftovers.':ffCookOnceLimit()>1?'Plus: find up to '+ffCookOnceLimit()+' cheaper next-day leftover lunches in this plan.':'Free: find one cheaper next-day leftover lunch. Plus can compare multiple lunches together.';
 }
 async function ffCookOncePreview(){
   const out=document.getElementById('ffCookOnceOutput'),btn=document.getElementById('ffCookOncePreview');
   if(!out||!btn||!ffCookOnceAvailable())return;
   const request=++ffCookOnceRequest;ffCookOnceCandidate=null;const apply=document.getElementById('ffCookOnceApply');if(apply)apply.hidden=true;btn.disabled=true;out.textContent='Comparing full shopping packs…';
   try{
     const {planCookOnce}=await import('./cook-once.mjs?v=1');
     if(request!==ffCookOnceRequest||!ffCookOnceAvailable())return;
     const retailer=selectedRetailer(),days=ffCookOnceDays(),pantry={};
     for(const [id,qty] of Object.entries(state.pantry||{}))if(P[id]&&Number.isFinite(Number(qty))&&Number(qty)>=0)pantry[id]=Number(qty);
     const quote=(need,stock)=>Math.round(hybridQuote(retailer,need,stock).total*100);
     const result=planCookOnce({days,pantry,quote,allowedSources:ffCookOnceSources(),maxLinks:ffCookOnceLimit()});
     // Check that the same-shop baseline matches the current pricing path before showing a claim.
     if(result.baselinePennies!==Math.round(hybridQuote(retailer).total*100))throw new Error('Baseline mismatch');
     if(!result.links.length){out.textContent='No cheaper reviewed next-day lunch substitution was found for this plan. Your existing meals are unchanged.';return;}
     const links=result.links.map(ffCookOnceMakeLink);
     if(ffCookOnceValidLinks(links).length!==links.length)throw Error('Invalid proposed links');
     ffCookOnceCandidate={key:ffCookOncePreviewKey(),links,estimatedPennies:result.estimatedPennies};
     document.getElementById('ffCookOnceApply').hidden=false;
     const details=links.map(link=>{
       const m=meal(link.from),l=slotFor(lunch,link.to);
       const amounts=Object.entries(days[link.from].dinner.ingredients).map(([id,q])=>'<li>'+esc(P[id].n)+': '+esc(fmtQty(id,q*2))+'</li>').join('');
       return '<div style="border-top:1px solid #d7e5db;padding:8px 0"><p><b>Day '+(link.from+1)+':</b> Cook two household batches of '+esc(m.n)+'. Serve one and reserve the other before serving. <b>Day '+(link.to+1)+':</b> use it instead of '+esc(safeSlotName(l))+'.</p><details><summary>Double-batch ingredient quantities</summary><ul>'+amounts+'</ul><p>Cook in separate batches if necessary. Follow the original recipe for each batch.</p></details></div>';
     }).join('');
     out.innerHTML='<p><b>'+money(result.estimatedSavingPennies/100)+' potential basket saving</b> · '+esc(retailer)+' estimate · '+links.length+' linked lunch'+(links.length===1?'':'es')+'</p><p>'+money(result.baselinePennies/100)+' → '+money(result.estimatedPennies/100)+' (meal ingredients only; same pantry and retailer).</p>'+details+'<p class="small">Cool promptly and refrigerate within two hours; use the next day, reheat only once until steaming hot throughout. If cooling or storage is uncertain, discard. Check product labels. Select Apply to update your basket and plan.</p>';
   }catch(err){if(request===ffCookOnceRequest)out.textContent='The comparison could not be verified. Your existing plan and basket are unchanged.';console.warn('Cook-once preview',err);}
   finally{if(request===ffCookOnceRequest)btn.disabled=!ffCookOnceAvailable();}
 }
 function ffHomeFoodSummary(){
   const out=document.getElementById('ffHomeFoodSummary');if(!out||!state)return;
   const pantry=Object.keys(state.pantry||{}).filter(k=>P[k]&&Number(state.pantry[k])>0).length;
   const lunches=ffCookOnceValidLinks().length,frozen=ffFreezerValidDinners().filter(row=>!row.eaten).length;
   const parts=[pantry?pantry+' pantry ingredient'+(pantry===1?'':'s')+' saved':'Add your pantry ingredients to get started'];
   if(lunches)parts.push(lunches+' linked leftover lunch'+(lunches===1?'':'es'));
   if(frozen)parts.push(frozen+' freezer dinner'+(frozen===1?'':'s')+' reserved');
   out.textContent=parts.join(' · ');
 }
 function ffBudgetRealitySummary(){
   const out=document.getElementById('ffBudgetRealityOutput');if(!out)return;
   if(!state.plan.length){out.textContent='Build a plan to see your budget position.';return;}
   const x=wholeShopBudgetEstimate(state.total,state.extrasAllowance,state.budget);
   const records=normaliseReceipts(state.receiptHistory).slice(0,4);
   const sum=records.reduce((a,r)=>({actual:a.actual+r.actual,budget:a.budget+r.budget,estimate:a.estimate+r.estimate}),{actual:0,budget:0,estimate:0});
   const diff=sum.budget-sum.actual;
   out.innerHTML='<p><b>Current whole-shop estimate: '+money(x.combined)+'</b><br>'+money(Math.abs(x.remaining))+(x.remaining<0?' above':' below')+' your target, including the household extras allowance.</p>'
    +(records.length?'<p><b>Last '+records.length+' recorded shop'+(records.length===1?'':'s')+': '+money(sum.actual/100)+'</b><br>'+money(Math.abs(diff)/100)+(diff<0?' above':' below')+' the combined starting budgets ('+money(sum.budget/100)+'). Starting estimates: '+money(sum.estimate/100)+'.</p><p class="small">These are entered checkout totals, not verified savings caused by Farefully. Shops may cover different periods or items.</p>':'<p class="small">Record your final checkout total in the basket to build an actual-spend history. Estimates are not money already saved.</p>');
 }
 {const btn=document.getElementById('ffCookOncePreview');if(btn)btn.addEventListener('click',ffCookOncePreview);const apply=document.getElementById('ffCookOnceApply'),remove=document.getElementById('ffCookOnceRemove');if(apply)apply.addEventListener('click',ffCookOnceApply);if(remove)remove.addEventListener('click',ffCookOnceRemove);}

function renderUnsafe(){
  const oldFrozen=ffFreezerStoredDinners(),validFrozen=ffFreezerValidDinners();const invalidFrozen=!!state.freezerDinner&&(!validFrozen.length||oldFrozen.length!==validFrozen.length);if(invalidFrozen){ffFreezerSaveDinners(validFrozen);budgetRescuePreview=null;paydayPreview=null;}
  const oldLinks=ffCookOnceStoredLinks(),validLinks=ffCookOnceValidLinks();const invalidLink=!!state.cookOnceLink&&(!validLinks.length||oldLinks.length!==validLinks.length);if(invalidLink){state.cookOnceLink=validLinks.length>1?validLinks:validLinks[0]||null;budgetRescuePreview=null;paydayPreview=null;}
  calc();renderPackedLunchMode();renderBasketReview();personalPriceEditor();renderFavourites();ffCookOnceRender();ffBudgetRealitySummary();ffHomeFoodSummary();if(invalidLink){const out=document.getElementById('ffCookOnceOutput');if(out)out.textContent='Your plan or dietary settings changed. Affected linked lunches have been removed and their original lunches restored. Review the updated basket before shopping.';}
  const p=prof(),hasPlan=state.plan.length>0,retailer=selectedRetailer(),autoShop=!RETAILERS[state.supermarket];
  const matchingDinners=hasPlan?-1:allDinners().filter(m=>!hardBlocked(m)).length;
  document.getElementById('profileBtn').textContent=p?p.name:'Set up';
  document.getElementById('setupBanner').classList.toggle('show',!!p&&(!state.setupComplete||!state.tasteComplete||!state.dietComplete));
  document.getElementById('greet').textContent=p?'Good evening, '+p.name:'Good evening';
  const shopEstimate=wholeShopBudgetEstimate(state.total,state.extrasAllowance,state.budget),rem=shopEstimate.remaining;
  document.getElementById('spend').textContent='£'+shopEstimate.combined.toFixed(2);
  document.getElementById('target').textContent='/ '+money(state.budget);
  document.getElementById('remain').textContent=(rem>=0?'Est. '+money(rem)+' below':'Est. '+money(Math.abs(rem))+' above');
  document.getElementById('ring').style.setProperty('--p',state.budget>0?Math.min(100,Math.round(shopEstimate.combined/state.budget*100)):(shopEstimate.combined>0?100:0));
  const planTitle=document.getElementById('planTitle');if(planTitle)planTitle.textContent=(state.paydayBackup?'Payday Mode · ':'')+state.days+'-day plan';
  farefullyRenderDailyNutrition();
  const legacyNotice=document.getElementById('savedFortnightNote');
  if(legacyNotice){legacyNotice.hidden=!(state.plan?.length===14&&!farefullyMayPlanFortnight());}
  const savedPrefs=document.getElementById('planFilterSummary');if(savedPrefs){const values=Object.values(state.taste?.ingredients||{});const strict=values.filter(v=>v===-2).length;const soft=values.filter(v=>v===-1).length;savedPrefs.textContent='Saved ingredient preferences: '+strict+' Never suggest, '+soft+' Not keen';}

  const hero=document.getElementById('hero'),heroAction=document.getElementById('heroAction'),m0=hasPlan?meal(0):null;
  if(m0){
    hero.style.backgroundImage=photoBackground(m0);document.getElementById('heroTitle').textContent=m0.n+' tonight';
    document.getElementById('heroTime').textContent=m0.t+' min';document.getElementById('heroPP').textContent=money(cost(m0)/(state.adults+state.children))+' pp';
    const pc=Object.keys(effectiveIngredients(m0.i)).filter(k=>(state.pantry[k]||0)>0).length;document.getElementById('heroPantry').textContent=pc+' pantry item'+(pc==1?'':'s');
    heroAction.textContent=ffFreezerValidDinners().some(x=>x.day===0)?'Freezer dinner details →':'Start cooking →';heroAction.onclick=()=>openRecipe(0);document.getElementById('heroPrep').innerHTML=prepBadges(m0)+offerBadge(m0)
  }else{
    hero.style.backgroundImage='none';document.getElementById('heroTitle').textContent=matchingDinners>0?'Your plan is ready to generate':state.setupComplete?'No dinners meet all strict exclusions':'Set up your household';
    document.getElementById('heroTime').textContent=matchingDinners>0?matchingDinners+' matching dinners':'Review your settings';document.getElementById('heroPP').textContent='';document.getElementById('heroPantry').textContent='';document.getElementById('heroPrep').innerHTML='';
    heroAction.textContent=matchingDinners>0&&state.setupComplete?'Generate my plan →':'Review household settings →';heroAction.onclick=matchingDinners>0&&state.setupComplete?rebuildPlan:openSetup
  }

  const m1=state.plan.length>1?meal(1):null;
  document.getElementById('tom').innerHTML=m1?`<img class="thumb" src="${image(m1)}" data-ff-photo-id="${esc(m1.id)}" loading="lazy" decoding="async" data-ff-action="open-recipe" data-index="${Math.min(1,state.plan.length-1)}" alt="${esc(m1.n)}"><div><div class="pill">Tomorrow</div><h3 data-ff-action="open-recipe" data-index="${Math.min(1,state.plan.length-1)}">${esc(m1.n)}</h3><div class="small">⏱ ${m1.t} min · ${money(cost(m1)/(state.adults+state.children))} pp</div>${householdFitBadge(m1)}${prepBadges(m1)}${offerBadge(m1)}</div><button class="chev" aria-label="Open tomorrow's recipe" data-ff-action="open-recipe" data-index="${Math.min(1,state.plan.length-1)}">›</button>`:`<div style="grid-column:1/-1;padding:8px"><b>No matching tomorrow meal</b><div class="small">Adjust the dietary profile to rebuild the plan safely.</div></div>`;
  document.getElementById('forecast').textContent=hasPlan?(rem>=0?'Within estimate':'Over estimate'):'No plan';
  const lc=document.getElementById('libraryCount');if(lc)lc.textContent=allDinners().length+' family dinners available';updateCustomRecipeSummary();
  const prepMeals=state.plan.map((x,i)=>meal(i)).filter(Boolean),batchCount=prepMeals.filter(m=>prepFlags(m).batch).length,freezeCount=prepMeals.filter(m=>prepFlags(m).freeze).length,prepSummary=document.getElementById('prepSummary');
  if(prepMeals.length&&(batchCount||freezeCount)){prepSummary.style.display='flex';prepSummary.innerHTML=`<div><b>Meal-prep friendly plan</b><div class="prepcounts">${batchCount} batch-cook option${batchCount===1?'':'s'} · ${freezeCount} freezer-friendly option${freezeCount===1?'':'s'}</div></div><div class="prepbadges"><span class="prepbadge batch">🍲 Batch cook</span><span class="prepbadge freeze">❄️ Freezer friendly</span></div>`}else prepSummary.style.display='none';
  document.getElementById('days').innerHTML=state.plan.map((x,i)=>`<button class="day" data-ff-action="scroll-day" data-index="${i}"><b>${state.paydayBackup?'Day '+(i+1):['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i%7]}</b><div class="small">${i+1}</div></button>`).join('');
  document.getElementById('plans').innerHTML=state.plan.map((x,i)=>{const m=meal(i),b=slotFor(breakfast,i),l=slotFor(lunch,i),sn=slotFor(snacks,i);return`<div class="meal card" id="m${i}"><img class="thumb" src="${image(m)}" data-ff-photo-id="${esc(m.id)}" loading="lazy" decoding="async" data-ff-action="open-recipe" data-index="${i}" alt="${esc(m.n)}"><div><div class="small" style="font-weight:800">DAY ${i+1}</div><h3 data-ff-action="open-recipe" data-index="${i}">${esc(m.n)}</h3><div class="small">⏱ ${m.t} min · ${money(cost(m)/(state.adults+state.children))} pp</div>${householdFitBadge(m)}${prepBadges(m)}${offerBadge(m)}<div class="desc">${esc(m.d)}</div>${householdFitExplanation(m)}${ffFreezerValidDinners().some(x=>x.day===i)?'<div class="small"><b>Freezer dinner · original ingredients not on shopping list.</b></div>':''}${ffCookOnceValidLinks().some(x=>x.from===i)?'<div class="small"><b>Cook two household batches today; reserve one for tomorrow.</b></div>':''}<div class="mealextras"><b>Breakfast:</b> ${esc(safeSlotName(b))}<br><b>Lunch:</b> ${esc(ffCookOncePlanLunch(i))}<br><b>Snack:</b> ${esc(safeSlotName(sn))}</div><div class="actions"><button class="soft" data-ff-action="open-swap" data-index="${i}">↔ Swap</button></div></div><button class="chev" aria-label="Open ${esc(m.n)} recipe" data-ff-action="open-recipe" data-index="${i}">›</button></div>`}).join('')||planEmptyMessage(matchingDinners);

  document.getElementById('basketTotal').textContent=money(state.total);
  const basketBudget=document.getElementById('basketRemain');
  if(basketBudget){basketBudget.textContent=rem>=0?money(rem)+' below target (estimated)':money(Math.abs(rem))+' above target (estimated)';basketBudget.classList.toggle('over',rem<0)}
  const groups={};for(const[k,v]of Object.entries(state.basket)){const item=P[k];if(!item)continue;(groups[item.c]||=[]).push([k,v])}
  const basketKeys=Object.keys(state.basket).filter(k=>P[k]);
  const extras=validShoppingExtras();
  const collected=basketKeys.filter(k=>state.checked[k]).length+extras.filter(x=>state.checked['extra:'+x.id]).length;
  let progress=document.getElementById('basketCollectionProgress');
  if(!progress){progress=document.createElement('div');progress.id='basketCollectionProgress';progress.className='small';document.getElementById('basketGroups').before(progress)}
  progress.textContent=collected+' of '+(basketKeys.length+extras.length)+' shopping items collected';
  let collectionHint=document.getElementById('basketCollectionHint');
  if(!collectionHint){
    collectionHint=document.createElement('p');
    collectionHint.id='basketCollectionHint';
    collectionHint.className='small';
    collectionHint.style.cssText='margin:6px 0 14px;line-height:1.45;color:#476459';
    progress.after(collectionHint);
  }
  collectionHint.textContent='Shopping as you go? Tick an item when you put it in your trolley. Tick it again to undo. Your progress saves across devices.';
  document.getElementById('basketGroups').innerHTML=plusShopCategories().filter(cat=>groups[cat]).map(c=>[c,groups[c]]).map(([c,items])=>`<div class="aisle card"><div class="aisletop"><h3>${esc(c)}</h3><b>${money(items.reduce((sum,x)=>sum+x[1].line,0))}</b></div>${items.map(([k,v])=>`<div class="shoprow ${state.checked[k]?'done':''}" role="checkbox" tabindex="0" aria-checked="${!!state.checked[k]}" aria-label="${esc(P[k].n)}: ${state.checked[k]?'collected':'still needed'}. Tap to change." data-shop-name="${esc(P[k].n.toLowerCase())}" data-shop-checked="${state.checked[k]?'1':'0'}" data-ff-action="toggle-basket" data-key="${esc(k)}"><div class="check">${state.checked[k]?'✓':''}</div><div><b>${esc(P[k].n)}</b><div class="small">${v.live&&v.liveQuote?v.liveQuote.items.map(x=>`${x.packs} × ${esc(shoppingPackLabel(k,x.row._qty,P[k].u))}`).join(' + '):`${v.packs} × ${shoppingPackLabel(k,P[k].pack,P[k].u)} · recipe need ${fmtQty(k,state.need[k]||0)}`}${v.have?' · pantry '+fmtQty(k,v.have):''}${v.personal?'<span class="liveprice">YOUR PRICE</span>':v.live?'<span class="liveprice">RECENT PRICE</span>':'<span class="fallbackprice">MODEL</span>'}${coeliacMode()&&coeliacLabelCheck(k)?'<span class="fallbackprice">CHECK COELIAC LABEL</span>':''}${wheatFreeMode()&&wheatLabelCheck(k)?'<span class="fallbackprice">CHECK WHEAT LABEL</span>':''}</div>${v.live&&v.liveQuote?`<div class="productdetail">${v.liveQuote.items.map(x=>esc(liveProductName(x.row))).join(' + ')}</div>`:''}</div><b>${money(v.line)}</b></div>`).join('')}</div>`).join('')||'<div class="card" style="padding:16px"><div class="small">No shopping lines yet.</div></div>';

  renderShoppingExtras();
  renderWholeShopBudget(hasPlan);
  renderBudgetRescue();
  renderPayday();
  refreshShoppingAssistant();
  applyShoppingFilters();

  const dietaryNote=document.getElementById('basketDietaryNote');
  if(dietaryNote){
    if(coeliacMode()){dietaryNote.style.display='block';dietaryNote.innerHTML='<b>Coeliac mode active:</b> Farefully has used gluten-free substitutions where configured. Packaged items marked <b>CHECK COELIAC LABEL</b> still need verification for ingredients, “may contain” warnings and cross-contamination.'}
    else if(wheatFreeMode()){dietaryNote.style.display='block';dietaryNote.innerHTML='<b>Wheat-free mode active:</b> Farefully excludes known wheat-based ingredients and uses wheat-free substitutions where configured. Packaged items marked <b>CHECK WHEAT LABEL</b> still need the exact ingredient and allergen label checked.'}
    else if((state.allergens||[]).length){dietaryNote.style.display='block';dietaryNote.innerHTML='<b>Allergen filter active:</b> recommendations use known ingredient metadata, but the exact supermarket product label remains the authority. Always verify ingredients and “may contain” statements.'}
    else dietaryNote.style.display='none'
  }
  const retailerNote=document.getElementById('retailerNote');
  const basketCoverage=document.getElementById('basketCoverage');
  const hasCurrentMatches=!!(LIVE_RETAILERS.has(retailer)&&hasFreshRetailerRows(retailer));
  if(retailerNote)retailerNote.textContent=(autoShop?'Suggested shop: ':'')+retailer+'-based estimate';
  if(basketCoverage){
    const matched=Math.max(0,Number(state.liveCoverage?.matched)||0);
    const eligible=Math.max(0,Number(state.liveCoverage?.eligible)||0);
    const personal=Object.values(state.basket||{}).filter(row=>row.personal).length;
    if(personal)basketCoverage.textContent=personal+' household-entered price lines · '+matched+' recent product matches · '+Math.max(0,eligible-personal-matched)+' benchmark lines. Estimates, not checkout quotes.';
    else basketCoverage.textContent=hasCurrentMatches&&eligible&&matched
      ?matched+' of '+eligible+' ingredient lines matched with recent product data. Remaining prices are modelled; not a checkout quote.'
      :'Benchmark-based estimate. No current supermarket price matches are available. Actual product prices, packs and checkout totals may differ.';
  }
  const budgetInsights=document.getElementById('basketBudgetInsights');
  if(budgetInsights){
    if(!hasPlan){budgetInsights.textContent='Build a meal plan to see an indicative basket breakdown. No checkout price is guaranteed.';}
    else{
      const basketLines=Object.entries(state.basket).filter(([id])=>P[id]);
      const personal=basketLines.filter(([,row])=>row.personal).length;
      const modelled=Math.max(0,basketLines.length-personal-Math.max(0,Number(state.liveCoverage?.matched)||0));
      const biggest=basketLines.slice().sort((a,b)=>b[1].line-a[1].line).slice(0,3)
        .map(([id,row])=>P[id].n+' ('+money(row.line)+')').join(', ');
      const gap=-shopEstimate.remaining;
      budgetInsights.textContent=
        state.plan.length+' planned days · '+basketLines.length+' grocery lines · includes matching breakfast, lunch, dinner and snack ingredients.\n'
        +'Average planned grocery cost per day: '+money(state.total/state.plan.length)+' (not per person).\n'
        +'Pack sizes are rounded up and saved pantry amounts are deducted. Everyday extras are not individually priced; the saved allowance is reserved separately.\n'
        +(personal?personal+' grocery lines use household-entered pack prices; '+modelled+' use benchmark estimates.\n':hasCurrentMatches&&modelled<basketLines.length
          ?modelled+' grocery lines use modelled prices. Remaining lines use recent product matches.\n'
          :'All basket lines use indicative benchmark prices.\n')
        +(gap>0
          ?'Combined grocery and allowance estimate is '+money(gap)+' above your target. Open a dinner swap in Plan to see estimated lower-cost choices first, or review your budget and pantry.\n'
          :'Combined grocery and allowance estimate is '+money(Math.abs(gap))+' below your target. Keep a buffer for checkout differences.\n')
        +(biggest?'Largest estimated basket lines: '+biggest+'.':'');
    }
  }
  renderPantryPicker();renderPantryHighlights();ffRenderFreezer();ffRenderFreezerPlan();ffRenderPlusReceiptInsights();renderCupboardMeals();renderRetailerComparison();renderWeeklyOffers();
  if(invalidFrozen){const note=document.getElementById('ffFreezerPlanOutput');if(note)note.textContent='The freezer allocation no longer matches this plan or household. The original dinner ingredients are back in the shopping basket. Review your list.';}
  const shopSummary=autoShop?`No preference → ${retailer} lowest model estimate`:state.supermarket;
  document.getElementById('householdCard').innerHTML=`<p><b>Adults:</b> ${state.adults}</p><p><b>Children:</b> ${state.children}</p><p><b>Plan:</b> ${state.days} days</p><p><b>Whole-shop budget:</b> ${money(state.budget)}</p><p><b>Reserved for extras:</b> ${money(normaliseExtrasAllowance(state.extrasAllowance))}</p><p><b>Meal ingredient target:</b> ${money(mealBudgetTarget())}</p><p><b>Supermarket:</b> ${esc(shopSummary||'Not selected')}</p><p><b>Loyalty pricing:</b> ${state.loyaltyPricing?'On':'Off'}</p><p><b>Weekly offers in planning:</b> ${state.useWeeklyOffers?'On':'Off'}</p><p><b>Diet:</b> ${esc(state.dietPattern==='omnivore'?'No specific diet':state.dietPattern)}</p><p><b>Extra exclusions:</b> ${esc((state.avoidGroups||[]).join(', ')||'None')}</p><p><b>Allergen filters:</b> ${esc((state.allergens||[]).join(', ')||'None')}</p><p><b>Not keen:</b> ${esc(Object.entries(state.taste?.proteins||{}).filter(([k,v])=>v===-1&&k!=='Halloumi & cheese').map(([k])=>k).concat(Object.entries(state.taste?.styles||{}).filter(([,v])=>v===-1).map(([k])=>k),Object.entries(state.taste?.ingredients||{}).filter(([,v])=>v===-1).map(([k])=>k)).join(', ')||'None')}</p><p><b>Never suggest:</b> ${esc(Object.entries(state.taste?.proteins||{}).filter(([k,v])=>v===-2&&k!=='Halloumi & cheese').map(([k])=>k).concat(Object.entries(state.taste?.styles||{}).filter(([,v])=>v===-2).map(([k])=>k),Object.entries(state.taste?.ingredients||{}).filter(([,v])=>v===-2).map(([k])=>k),(state.avoid||[])).join(', ')||'Nothing added')}</p><p><b>Weeknight time:</b> ${state.maxTime>=999?'No limit':state.maxTime+' minutes'}</p><p><b>Priority:</b> ${esc({budget:'Lowest cost',family:'Everyone eats it',quick:'Quick cooking',variety:'More variety',balance:'Balanced'}[state.priority]||'Balanced')}</p><div class="profile-summary"><b>Taste Profile:</b> ${state.tasteComplete?'Active · recommendations ranked for this household':'Not finished yet'}</div><p><b>Profile:</b> ${state.setupComplete&&state.tasteComplete?'Ready':'Setup incomplete'}</p>`;
  applyAccessibility();save()
}

// Fail visibly if a recipe, basket or pricing renderer ever throws.
// Authentication, cloud data and membership are left intact.
function render(){
 try {return renderUnsafe()}
 catch(err){
   console.error('Farefully planner display error',err);
   cloudShowGate('Farefully could not display your planner or basket. Your account data is still saved. Refresh to retry; if this continues, contact support@farefully.co.uk.',true);
   cloudStatus('Planner display issue · refresh to retry',true);
   return false;
 }
}

let customEditingId=null,customDraftIngredients={};
function customRecipeEmoji(cat){return({'Chicken':'🍗','Beef':'🥩','Lamb':'🍖','Fish':'🐟','Pork & sausage':'🌭','Vegetarian':'🥦','Roast':'🍽️'})[cat]||'🍽️'}
function updateCustomRecipeSummary(){const el=document.getElementById('customRecipeSummary');if(!el)return;const n=state?.customRecipes?.length||0;el.textContent=n?`${n} family recipe${n===1?'':'s'} saved. They are available to the planner and meal swaps.`:'Add your own family favourites and Farefully can plan and shop for them.'}
function renderCustomRecipes(){
  const list=document.getElementById('customRecipeList');if(!list)return;const rows=state.customRecipes||[];
  list.innerHTML=rows.length?rows.map(m=>`<div class="customrecipe-item"><div class="customrecipe-top"><div><b>${esc(m.e||'🍽️')} ${esc(m.n)}</b><div class="small">${esc(m.cat)} · ${m.t} min · ${Object.keys(m.i||{}).length} ingredients</div>${prepBadges(m)}</div>${householdFitBadge(m)}</div><div class="customrecipe-actions"><button data-ff-action="edit-custom-recipe" data-id="${esc(m.id)}">Edit</button><button class="delete" data-ff-action="delete-custom-recipe" data-id="${esc(m.id)}">Delete</button></div></div>`).join(''):'<div class="pantryempty">No custom recipes yet. Add a family favourite and it becomes part of Farefully.</div>';
  updateCustomRecipeSummary()
}
function openCustomRecipes(){renderCustomRecipes();document.getElementById('customRecipes').classList.add('show');focusDialog('customRecipes')}
function closeCustomRecipes(){document.getElementById('customRecipes').classList.remove('show')}
function populateCustomIngredientSelect(){const sel=document.getElementById('customIngSelect');if(!sel)return;sel.innerHTML=Object.entries(P).sort((a,b)=>a[1].n.localeCompare(b[1].n)).map(([id,p])=>`<option value="${esc(id)}">${esc(p.n)} (${esc(p.u)})</option>`).join('');updateCustomIngredientUnit()}
function updateCustomIngredientUnit(){const id=document.getElementById('customIngSelect')?.value,el=document.getElementById('customIngUnit');if(el)el.textContent=P[id]?.u||'unit'}
function renderCustomDraftIngredients(){const el=document.getElementById('customIngredientList');if(!el)return;const entries=Object.entries(customDraftIngredients);el.innerHTML=entries.length?entries.map(([id,q])=>`<div class="customingrow"><b>${esc(P[id]?.n||id)}</b><span class="qty">${esc(fmtQty(id,q))}</span><button aria-label="Remove ${esc(P[id]?.n||id)}" data-ff-action="remove-custom-ingredient" data-id="${esc(id)}">×</button></div>`).join(''):'<div class="pantryempty">No ingredients added yet.</div>'}
function openCustomRecipeEditor(id=null){
  customEditingId=id;const m=id?(state.customRecipes||[]).find(x=>x.id===id):null;customDraftIngredients={};
  document.getElementById('customEditorTitle').textContent=m?'Edit recipe':'Add a recipe';
  document.getElementById('customRecipeName').value=m?.n||'';document.getElementById('customRecipeTime').value=m?.t||30;document.getElementById('customRecipeCategory').value=m?.cat||'Chicken';document.getElementById('customRecipeDesc').value=m?.d||'';document.getElementById('customRecipeBatch').checked=!!m?.batch;document.getElementById('customRecipeFreeze').checked=!!m?.freeze;document.getElementById('customRecipeMethod').value=(m?.steps||[]).join('\n');
  if(m)Object.entries(m.i||{}).forEach(([k,q])=>customDraftIngredients[k]=Math.round(q*pf()*10)/10);
  populateCustomIngredientSelect();renderCustomDraftIngredients();closeCustomRecipes();document.getElementById('customRecipeEditor').classList.add('show');focusDialog('customRecipeEditor')
}
function closeCustomRecipeEditor(){document.getElementById('customRecipeEditor').classList.remove('show');openCustomRecipes()}
function addCustomIngredient(){const id=document.getElementById('customIngSelect').value,q=+document.getElementById('customIngQty').value;if(!id||!Number.isFinite(q)||q<=0){showToast('Enter an ingredient amount above zero');return}customDraftIngredients[id]=(customDraftIngredients[id]||0)+q;document.getElementById('customIngQty').value='1';renderCustomDraftIngredients()}
function removeCustomIngredient(id){delete customDraftIngredients[id];renderCustomDraftIngredients()}
function saveCustomRecipe(){
  const name=document.getElementById('customRecipeName').value.trim(),time=+document.getElementById('customRecipeTime').value,cat=document.getElementById('customRecipeCategory').value,desc=document.getElementById('customRecipeDesc').value.trim(),steps=document.getElementById('customRecipeMethod').value.split(/\n+/).map(x=>x.trim()).filter(Boolean);
  if(name.length<2){showToast('Give the recipe a name');return}if(!Number.isFinite(time)||time<5){showToast('Add a cooking time');return}if(!Object.keys(customDraftIngredients).length){showToast('Add at least one ingredient');return}if(!steps.length){showToast('Add at least one method step');return}
  const scale=Math.max(.1,pf()),ingredients={};Object.entries(customDraftIngredients).forEach(([id,q])=>ingredients[id]=q/scale);
  const recipe={id:customEditingId||('custom_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),n:name.slice(0,70),cat,e:customRecipeEmoji(cat),t:Math.min(240,Math.round(time)),d:(desc||'A household favourite').slice(0,120),i:ingredients,steps:steps.slice(0,20),batch:document.getElementById('customRecipeBatch').checked||document.getElementById('customRecipeFreeze').checked,freeze:document.getElementById('customRecipeFreeze').checked,custom:true};
  state.customRecipes=state.customRecipes||[];const idx=state.customRecipes.findIndex(x=>x.id===recipe.id);if(idx>=0)state.customRecipes[idx]=recipe;else{if(state.customRecipes.length>=50){showToast('Custom recipe limit reached');return}state.customRecipes.push(recipe)}
  calc();save();render();document.getElementById('customRecipeEditor').classList.remove('show');openCustomRecipes();showToast(idx>=0?'Recipe updated':'Recipe saved')
}
function editCustomRecipe(id){openCustomRecipeEditor(id)}
function deleteCustomRecipe(id){const m=(state.customRecipes||[]).find(x=>x.id===id);if(!m)return;state.customRecipes=state.customRecipes.filter(x=>x.id!==id);delete state.ratings?.[id];const wasPlanned=state.plan.includes(id);if(wasPlanned)build();else{calc();save()}render();renderCustomRecipes();showToast(wasPlanned?'Recipe deleted and plan refreshed':'Recipe deleted')}
function rebuildWithCustomRecipes(){if(!state.customRecipes?.length){showToast('Add a custom recipe first');return}build();render();closeCustomRecipes();go('plan');showToast('Plan rebuilt with your recipes in the mix')}

function go(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));document.getElementById(id).classList.add('active');document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));scrollTo(0,0)}document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));
function ffOpenBudgetTool(id){go('basket');if(!id)return;const target=document.getElementById(id);if(target&&!target.hidden&&typeof target.scrollIntoView==='function')target.scrollIntoView({block:'start',behavior:'auto'})}
for(const [button,target] of [['ffQuickBasket',null],['ffQuickPayday','paydayPanel'],['ffQuickTrolley','actualTrolleyPanel']]){const el=document.getElementById(button);if(el)el.addEventListener('click',()=>ffOpenBudgetTool(target));}
function syncPressed(){document.querySelectorAll('.tastebtn,.dietbtn,.allergenbtn,#ratingButtons button').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false'))}
function applyAccessibility(){
  document.querySelectorAll('.field').forEach((field,i)=>{const control=field.querySelector('input,select,textarea'),label=field.querySelector('label');if(!control||!label)return;if(!control.id)control.id='farefullyField'+i;label.htmlFor=control.id});
  document.querySelectorAll('.overlay .sheet,.welcome .box').forEach((box,i)=>{box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.tabIndex=-1;const h=box.querySelector('h1,h2');if(h){if(!h.id)h.id='dialogTitle'+i;box.setAttribute('aria-labelledby',h.id)}});
  document.querySelectorAll('.thumb[onclick],h3[onclick],.shoprow[onclick]').forEach(el=>{if(el.dataset.kb==='1')return;el.dataset.kb='1';el.tabIndex=0;if(el.tagName!=='IMG')el.setAttribute('role','button');el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
  syncPressed()
}
function focusDialog(id){setTimeout(()=>{const root=document.getElementById(id),box=root?.querySelector('.sheet,.box');(box?.querySelector('input,select,button')||box)?.focus()},0)}
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=[...document.querySelectorAll('.overlay.show,.welcome.show')].pop();if(!open)return;if(open.id==='setup')closeSetup();else if(open.id==='profiles')closeProfiles();else if(open.id==='swap')closeSwap();else if(open.id==='ready')document.getElementById('ready').classList.remove('show');else if(open.id==='customRecipes')closeCustomRecipes();else if(open.id==='customRecipeEditor')closeCustomRecipeEditor();else if(open.id==='trustModal')closeTrustModal()});
function prefText(v){return v===1?'Love it':v===-1?'Not keen':v===-2?'Never suggest':'Fine'}
function cyclePref(el){const v=+el.dataset.value||0,next=v===0?1:v===1?-1:v===-1?-2:0;el.dataset.value=String(next);el.querySelector('span').textContent=prefText(next);syncPressed()}
function choosePriority(v){state.priority=v;document.querySelectorAll('[data-priority]').forEach(b=>b.classList.toggle('on',b.dataset.priority===v));syncPressed()}
function toggleAvoidGroup(el){el.classList.toggle('on');syncPressed()}
function toggleAllergen(el){el.classList.toggle('on');syncPressed()}
function tasteBucket(group){return group==='protein'?'proteins':group==='ingredient'?'ingredients':'styles'}
function loadTasteUI(){
  document.querySelectorAll('.tastebtn').forEach(el=>{const g=tasteBucket(el.dataset.group),v=state.taste?.[g]?.[el.dataset.key]||0;el.dataset.value=String(v);el.querySelector('span').textContent=prefText(v)});
  document.getElementById('maxTime').value=String(state.maxTime||45);document.getElementById('vegFrequency').value=state.vegFrequency||'some';document.getElementById('fishFrequency').value=state.fishFrequency||'some';document.getElementById('novelty').value=state.novelty||'balanced';choosePriority(state.priority||'balance');
  document.getElementById('dietPattern').value=state.dietPattern||'omnivore';
  document.querySelectorAll('[data-avoid]').forEach(b=>b.classList.toggle('on',(state.avoidGroups||[]).includes(b.dataset.avoid)));
  document.querySelectorAll('[data-allergen]').forEach(b=>b.classList.toggle('on',(state.allergens||[]).includes(b.dataset.allergen)))
}
function setupNext(step){if(step===3){const shop=document.getElementById('supermarket')?.value||'';if(!shop){showToast('Choose a supermarket or No preference');return}}[1,2,3,4,5,6].forEach(i=>{document.getElementById('setupStep'+i).classList.toggle('show',i===step);document.getElementById('setupDot'+i).classList.toggle('on',i<=step)})}
function openSetup(){
  const planLength=document.getElementById('planDays');
  if(planLength){
    const fortnight=planLength.querySelector('option[value="14"]');
    if(fortnight){fortnight.disabled=!farefullyMayPlanFortnight();fortnight.textContent=farefullyMayPlanFortnight()?'14 days':'14 days · Plus required';}
    planLength.value=(state.paydayBackup?.days||state.days)===14&&farefullyMayPlanFortnight()?'14':'7';
  }
  const note=document.getElementById('planAccessNote');
  if(note)note.textContent=farefullyMayPlanFortnight()?'You can build a seven- or fourteen-day plan.':'Seven-day planning is always free. Plus unlocks new fourteen-day plans. Saved plans are kept until you choose to replace them.';
  document.getElementById('adults').value=state.adults;document.getElementById('children').value=state.children;document.getElementById('budget').value=state.paydayBackup?.budget??state.budget;document.getElementById('setupExtrasAllowance').value=normaliseExtrasAllowance(state.paydayBackup?.extrasAllowance??state.extrasAllowance);document.getElementById('supermarket').value=state.supermarket||'';document.getElementById('loyaltyPricing').checked=state.loyaltyPricing!==false;document.getElementById('weeklyOffersPlanning').checked=state.useWeeklyOffers!==false;document.getElementById('avoid').value=(state.avoid||[]).join(', ');
  loadTasteUI();setupNext(state.setupComplete&&(!state.tasteComplete||!state.dietComplete)?3:1);document.getElementById('setup').classList.add('show');focusDialog('setup')
}
function closeSetup(){document.getElementById('setup').classList.remove('show')}
function saveSetup(){
  const a=document.getElementById('adults'),c=document.getElementById('children'),d=document.getElementById('planDays'),b=document.getElementById('budget'),shop=document.getElementById('supermarket'),av=document.getElementById('avoid');
  const enteredBudget=Number(b.value),extraInput=document.getElementById('setupExtrasAllowance'),enteredExtras=Number(extraInput.value);if(b.value.trim()===''||!Number.isFinite(enteredBudget)||enteredBudget<0||enteredBudget>5000||!Number.isFinite(enteredExtras)||enteredExtras<0||enteredExtras>5000){showToast('Enter a valid budget and allowance between £0 and £5,000');setupNext(2);return}state.extrasAllowance=normaliseExtrasAllowance(enteredExtras);
  state.adults=Math.max(1,+a.value||2);state.children=Math.max(0,+c.value||0);state.days=(+d.value===14&&farefullyMayPlanFortnight())?14:7;state.budget=Math.round(enteredBudget*100)/100;state.supermarket=shop.value||'No preference';state.loyaltyPricing=document.getElementById('loyaltyPricing').checked;state.useWeeklyOffers=document.getElementById('weeklyOffersPlanning').checked;state.avoid=av.value.split(',').map(x=>x.trim()).filter(Boolean);
  state.taste={proteins:{},styles:{},ingredients:{}};document.querySelectorAll('.tastebtn').forEach(el=>{const g=tasteBucket(el.dataset.group);state.taste[g][el.dataset.key]=+el.dataset.value||0});
  state.maxTime=+document.getElementById('maxTime').value||45;state.vegFrequency=document.getElementById('vegFrequency').value;state.fishFrequency=document.getElementById('fishFrequency').value;state.novelty=document.getElementById('novelty').value;
  state.dietPattern=document.getElementById('dietPattern').value||'omnivore';state.avoidGroups=[...document.querySelectorAll('[data-avoid].on')].map(b=>b.dataset.avoid);state.allergens=[...document.querySelectorAll('[data-allergen].on')].map(b=>b.dataset.allergen);
  state.checked={};state.paydayBackup=null;paydayPreview=null;state.setupComplete=true;state.tasteComplete=true;state.dietComplete=true;closeSetup();build();render();
  const people=state.adults+state.children,diet=state.dietPattern==='omnivore'?'No specific diet':state.dietPattern[0].toUpperCase()+state.dietPattern.slice(1);
  document.getElementById('readyDetails').innerHTML=`<b>${people} people</b><br>${state.days}-day plan · ${money(state.budget)} budget<br>${esc(diet)} · ${esc(state.supermarket||'No preference')}<br>✨ Taste + dietary profile applied${state.useWeeklyOffers?'<br>💷 Verified weekly offers can influence new plans':''}${state.avoid.length?'<br>Never suggesting: '+esc(state.avoid.join(', ')):''}`;document.getElementById('ready').classList.add('show');focusDialog('ready')
}
function seeMyPlan(){document.getElementById('ready').classList.remove('show');go('plan')}
function openProfiles(){renderProfiles();document.getElementById('profiles').classList.add('show');focusDialog('profiles')}function closeProfiles(){document.getElementById('profiles').classList.remove('show')}function renderProfiles(){
  document.getElementById('profileList').innerHTML=profiles.map(p=>{
    let ps=def();try{ps=JSON.parse(store.get(sk(p.id)))||def()}catch(e){}
    const incomplete=!ps.setupComplete||!ps.tasteComplete||!ps.dietComplete;
    return `<div class="prow"><div class="pav">${esc(p.name[0]||'?').toUpperCase()}</div><div><b>${esc(p.name)}${p.id===active?' ✓':''}</b><div class="small">${incomplete?'Setup incomplete':`${ps.adults+ps.children} people · ${ps.days} days · ${money(ps.budget)} · ${esc(ps.supermarket||'No shop')}`}</div></div><div class="profileactions">${p.id===active&&incomplete?`<button class="soft" data-ff-action="finish-profile">Finish</button>`:p.id===active?`<button class="danger" data-ff-action="reset-profile" data-profile-id="${esc(p.id)}">Reset</button>`:`<button class="soft" data-ff-action="switch-profile" data-profile-id="${esc(p.id)}">Use</button>`}<button class="danger" data-ff-action="delete-profile" data-profile-id="${esc(p.id)}">Delete</button></div></div>`
  }).join('')||'<div class="emptyhint">No household profiles yet.</div>'
}
function mkProfile(name){const id='p_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);profiles.push({id,name});store.set(PK,JSON.stringify(profiles));active=id;store.set(AK,id);state=def();store.set(sk(id),JSON.stringify(state));cloudQueueProfile(id);return id}function createProfile(){const el=document.getElementById('newName'),n=el.value.trim();if(!n){showToast('Add your name first');return}mkProfile(n.slice(0,40));el.value='';closeProfiles();render();openSetup()}function freshProfile(){const el=document.getElementById('freshName'),n=(el.value||'').trim()||'My household';mkProfile(n.slice(0,40));document.getElementById('welcome').classList.remove('show');render();openSetup()}function switchProfile(id){active=id;store.set(AK,id);load();closeProfiles();if(state.setupComplete&&state.tasteComplete&&state.dietComplete&&!state.plan.length)build();render();go('home');if(!state.setupComplete||!state.tasteComplete||!state.dietComplete)openSetup()}function resetProfile(id){store.set(sk(id),JSON.stringify(def()));cloudQueueProfile(id);if(id===active){state=def();render();openSetup()}renderProfiles()}function deleteProfile(id){cloudQueueDelete(id);profiles=profiles.filter(p=>p.id!==id);store.set(PK,JSON.stringify(profiles));store.del(sk(id));if(id===active){active=profiles[0]?.id||null;if(active){store.set(AK,active);load();if(state.setupComplete&&state.tasteComplete&&state.dietComplete&&!state.plan.length)build();render();go('home');if(!state.setupComplete||!state.tasteComplete||!state.dietComplete)openSetup()}else{store.del(AK);state=def();closeProfiles();render();document.getElementById('welcome').classList.add('show');return}}renderProfiles()}function pantryRows(){
  return Object.entries(P).map(([id,p])=>{const x=PANTRY_META[id]||[p.n,p.c||'Other',Math.max(1,Math.round(p.pack/2))];return{id,name:x[0],category:x[1],quick:x[2],unit:p.u,popular:!!CANONICAL[id]?.popular}}).sort((a,b)=>(b.popular-a.popular)||a.category.localeCompare(b.category)||a.name.localeCompare(b.name))
}
function setPantryCategory(cat){pantryCategory=cat;renderPantryPicker()}
function updatePantryUnit(){
  const id=document.getElementById('pantryIng')?.value;
  const p=P[id];
  const hint=document.getElementById('pantryUnitHint');
  if(hint&&p)hint.textContent=`Enter the amount in ${p.u}.`
}
function quickPantry(id){
  const row=pantryRows().find(x=>x.id===id);
  if(!row)return;
  state.pantry[id]=(state.pantry[id]||0)+row.quick;
  calc();render();showToast(`${row.name} added to pantry`)
}

 // Cooked freezer portions are separate from raw ingredient pantry stock.
 function ffDateKey(value){
   if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
   const date=new Date(value+'T00:00:00Z');
   return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value?value:null;
 }
 function ffTodayKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
 function ffNormalizeFreezer(rows,today=ffTodayKey()){
   const seen=new Set(),out=[];
   for(const row of Array.isArray(rows)?rows:[]){
     if(!row||typeof row.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(row.id)||seen.has(row.id)||typeof row.name!=='string')continue;
     const name=row.name.trim().slice(0,100),frozen=ffDateKey(row.frozen),review=ffDateKey(row.review);
     if(!name||!frozen||frozen>today||!Number.isInteger(row.portions)||row.portions<1||row.portions>100)continue;
     seen.add(row.id);out.push({id:row.id,name,portions:row.portions,frozen,review:review&&review>=frozen?review:null});
     if(out.length>=100)break;
   }
   return out.sort((a,b)=>(a.review||'9999-99-99').localeCompare(b.review||'9999-99-99')||a.frozen.localeCompare(b.frozen)||a.id.localeCompare(b.id));
 }
 function ffFreezerConsume(rows,id,quantity,today=ffTodayKey()){
   const clean=ffNormalizeFreezer(rows,today),entry=clean.find(x=>x.id===id);
   if(!entry||!Number.isInteger(quantity)||quantity<1||quantity>entry.portions)return null;
   return clean.map(x=>x.id===id?{...x,portions:x.portions-quantity}:x).filter(x=>x.portions>0);
 }

 // A freezer batch may replace one complete planned dinner after the household
 // explicitly verifies that the actual meal is identical to the current recipe.
 // Reservations do not remove stock until the household marks the meal eaten.

 function ffFreezerStoredDinners(raw=state?.freezerDinner){return Array.isArray(raw)?raw.slice(0,14):raw?[raw]:[];}
 function ffFreezerSaveDinners(rows){state.freezerDinner=rows.length>1?rows:rows[0]||null;}
 function ffFreezerRowValid(raw){
   if(!state||!raw||state.paydayBackup||!Number.isInteger(raw.day)||raw.day<0||raw.day>=state.plan.length||raw.generation!==state.planGeneration||!Number.isInteger(raw.people)||raw.people<1||raw.people!==state.adults+state.children||raw.factor!==pf())return null;
   const m=meal(raw.day);
   if(!ffCookOnceSourceValid(m)||m.id!==raw.recipeId||JSON.stringify(effectiveIngredients(m.i))!==raw.ingredients||typeof raw.batchName!=='string'||typeof raw.batchId!=='string')return null;
   return raw;
 }
 function ffFreezerValidDinners(raw=state?.freezerDinner){
   if(!state)return [];
   const batches=new Map(ffNormalizeFreezer(state.freezerMeals).map(x=>[x.id,x])),used=new Map(),recipes=new Map(),days=new Set(),out=[];
   // Eaten allocations retain their historical basket exclusion but never reserve remaining stock.
   const ordered=ffFreezerStoredDinners(raw).map(ffFreezerRowValid).filter(Boolean).sort((a,b)=>Number(b.eaten===true)-Number(a.eaten===true)||a.day-b.day);
   for(const row of ordered){
     if(days.has(row.day)||recipes.has(row.batchId)&&recipes.get(row.batchId)!==row.recipeId)continue;
     if(row.eaten!==true){
       const batch=batches.get(row.batchId),qty=(used.get(row.batchId)||0)+row.people;
       if(!batch||batch.name!==row.batchName||qty>batch.portions)continue;
       used.set(row.batchId,qty);
     }
     recipes.set(row.batchId,row.recipeId);days.add(row.day);out.push(row);
   }
   return out.sort((a,b)=>a.day-b.day);
 }
 // Legacy single-row callers continue to work.
 function ffFreezerDinnerValid(raw=state?.freezerDinner){return ffFreezerValidDinners(raw)[0]||null;}
 function ffFreezerReserved(batchId,rows=ffFreezerValidDinners()){return rows.filter(x=>x.batchId===batchId&&x.eaten!==true).reduce((n,x)=>n+x.people,0);}
 function ffFreezerPlanAvailable(){return !!state&&!!active&&!state.paydayBackup&&!basketReviewLocked()&&Number.isInteger(state.adults+state.children)&&state.adults+state.children>0&&ffFreezerValidDinners().length<state.plan.length;}
 function ffFreezerMakeDinner(day,batchId){
   if(!ffFreezerPlanAvailable()||!Number.isInteger(day)||day<0||day>=state.plan.length||ffCookOnceValidLinks().some(link=>link.from===day))return null;
   const rows=ffFreezerValidDinners(),m=meal(day),people=state.adults+state.children;
   if(rows.some(x=>x.day===day)||!ffCookOnceSourceValid(m)||rows.some(x=>x.batchId===batchId&&x.recipeId!==m.id))return null;
   const batch=ffNormalizeFreezer(state.freezerMeals).find(x=>x.id===batchId&&x.portions-ffFreezerReserved(x.id,rows)>=people);
   if(!batch)return null;
   return {day,batchId:batch.id,batchName:batch.name,recipeId:m.id,ingredients:JSON.stringify(effectiveIngredients(m.i)),people,factor:pf(),generation:state.planGeneration,eaten:false};
 }
 function ffFreezerDinnerCost(candidate){
   const existing=ffFreezerValidDinners(),proposed=[...existing,candidate];
   if(!candidate||ffFreezerValidDinners(proposed).length!==proposed.length)return null;
   const shop=selectedRetailer(),need={},linked=ffCookOnceValidLinks();
   for(let i=0;i<state.plan.length;i++)add(need,ffCookOnceDayNeed(i,pf(),linked,proposed));
   return {before:Math.round(hybridQuote(shop).total*100),after:Math.round(hybridQuote(shop,need,state.pantry).total*100),shop};
 }
 function ffRenderFreezerPlan(){
   const day=document.getElementById('ffFreezerPlanDay'),batch=document.getElementById('ffFreezerPlanBatch'),out=document.getElementById('ffFreezerPlanOutput'),apply=document.getElementById('ffFreezerPlanApply'),undo=document.getElementById('ffFreezerPlanUndo'),eat=document.getElementById('ffFreezerPlanEat'),manage=document.getElementById('ffFreezerManageDay'),summary=document.getElementById('ffFreezerReservationList');
   if(!day||!batch||!out||!apply||!undo||!eat||!manage||!summary||!state)return;
   const rows=ffFreezerValidDinners(),available=ffFreezerPlanAvailable();
   const oldDay=day.value,oldBatch=batch.value,oldManage=manage.value;
   day.innerHTML='<option value="">Choose a planned dinner</option>'+state.plan.map((_,i)=>ffCookOnceSourceValid(meal(i))&&!rows.some(x=>x.day===i)&&!ffCookOnceValidLinks().some(x=>x.from===i)?'<option value="'+i+'">Day '+(i+1)+' · '+esc(meal(i).n)+'</option>':'').join('');
   day.value=Array.from(day.options||[]).some(o=>o.value===oldDay)?oldDay:'';
   batch.innerHTML='<option value="">Choose a frozen batch</option>'+ffNormalizeFreezer(state.freezerMeals).filter(x=>x.portions-ffFreezerReserved(x.id,rows)>=state.adults+state.children).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+' · '+(x.portions-ffFreezerReserved(x.id,rows))+' unreserved portions</option>').join('');
   batch.value=Array.from(batch.options||[]).some(o=>o.value===oldBatch)?oldBatch:'';
   manage.innerHTML='<option value="">Choose a reservation</option>'+rows.filter(x=>!x.eaten).map(x=>'<option value="'+x.day+'">Day '+(x.day+1)+' · '+esc(x.batchName)+'</option>').join('');
   manage.value=Array.from(manage.options||[]).some(o=>o.value===oldManage)?oldManage:'';
   manage.disabled=!active||!rows.some(x=>!x.eaten);
   const selected=manage.value!==''?rows.find(x=>x.day===Number(manage.value)&&!x.eaten):null;
   summary.innerHTML=rows.length?'<p><b>'+rows.length+' freezer dinner'+(rows.length===1?'':'s')+'</b></p><ul>'+rows.map(x=>'<li>Day '+(x.day+1)+' · '+esc(x.batchName)+' · '+x.people+' portions '+(x.eaten?'eaten':'reserved')+'</li>').join('')+'</ul><p class="small">Original dinner ingredients are excluded from the basket. Reserved portions stay in freezer stock until marked eaten.</p>':'<p class="small">No freezer dinners reserved.</p>';
   day.disabled=batch.disabled=!available;undo.hidden=eat.hidden=!selected;undo.disabled=basketReviewLocked();eat.disabled=!active;apply.hidden=false;apply.disabled=true;
   if(!available){out.textContent='Finish active shopping or restore a regular plan before adding more freezer dinners.';return;}
   const candidate=day.value!==''&&batch.value?ffFreezerMakeDinner(Number(day.value),batch.value):null,cost=candidate?ffFreezerDinnerCost(candidate):null;
   if(!cost){out.textContent='Choose a reviewed dinner and enough unreserved portions from an exact matching batch. A batch cannot be used for different recipes.';return;}
   apply.disabled=false;const m=meal(candidate.day);
   out.textContent='Confirm the frozen batch contains the complete dinner with the same ingredients and no substitutions: '+Object.keys(effectiveIngredients(m.i)).map(k=>P[k].n).join(', ')+'. '+money((cost.before-cost.after)/100)+' estimated reduction in the '+cost.shop+' ingredient basket; no checkout saving is guaranteed.';
 }
 function ffFreezerPlanApply(){
   const day=document.getElementById('ffFreezerPlanDay'),batch=document.getElementById('ffFreezerPlanBatch');if(!day||!batch||day.value===''||!batch.value)return;
   const candidate=ffFreezerMakeDinner(Number(day.value),batch.value),cost=ffFreezerDinnerCost(candidate);if(!candidate||!cost)return;
   if(!window.confirm('Confirm this batch contains the entire selected dinner, with exact recipe ingredients, enough portions, safe storage and suitable product labels. Do not use it if storage or ingredients are uncertain. Reserve '+candidate.people+' portions?'))return;
   ffFreezerSaveDinners([...ffFreezerValidDinners(),candidate]);budgetRescuePreview=null;paydayPreview=null;calc();save();render();showToast('Freezer dinner reserved and basket updated.');
 }
 function ffFreezerSelectedReservation(){const select=document.getElementById('ffFreezerManageDay');return select&&select.value!==''?ffFreezerValidDinners().find(x=>x.day===Number(select.value)&&!x.eaten):null;}
 function ffFreezerPlanUndo(){
   const link=ffFreezerSelectedReservation();if(!active||basketReviewLocked()||!link)return;
   ffFreezerSaveDinners(ffFreezerValidDinners().filter(x=>x.day!==link.day));budgetRescuePreview=null;paydayPreview=null;calc();save();render();showToast('Reservation released. Original dinner ingredients restored.');
 }
 function ffFreezerPlanEat(){
   const link=ffFreezerSelectedReservation();if(!active||!link||!window.confirm('Record these '+link.people+' portions as eaten? This deducts them from freezer stock.'))return;
   const rows=ffFreezerValidDinners(),next=ffFreezerConsume(state.freezerMeals,link.batchId,link.people);if(!next)return;
   state.freezerMeals=next;ffFreezerSaveDinners(rows.map(x=>x.day===link.day?{...x,eaten:true}:x));save();render();showToast('Freezer stock updated.');
 }
 {for(const [id,fn,event] of [['ffFreezerPlanDay',ffRenderFreezerPlan,'change'],['ffFreezerPlanBatch',ffRenderFreezerPlan,'change'],['ffFreezerManageDay',ffRenderFreezerPlan,'change'],['ffFreezerPlanApply',ffFreezerPlanApply,'click'],['ffFreezerPlanUndo',ffFreezerPlanUndo,'click'],['ffFreezerPlanEat',ffFreezerPlanEat,'click']]){const el=document.getElementById(id);if(el)el.addEventListener(event,fn);}}

 function ffRenderFreezer(){
   const out=document.getElementById('ffFreezerList'),summary=document.getElementById('ffFreezerSummary'),form=document.getElementById('ffFreezerForm');if(!out||!summary||!form)return;
   const today=ffTodayKey(),rows=ffNormalizeFreezer(state.freezerMeals,today);
   const frozen=document.getElementById('ffFreezerFrozen'),review=document.getElementById('ffFreezerReview');
   frozen.max=today;if(!frozen.value)frozen.value=today;review.min=frozen.value;
   form.querySelectorAll('input,button').forEach(el=>el.disabled=!active);
   summary.textContent=rows.reduce((n,r)=>n+r.portions,0)+' individual portions in '+rows.length+' saved batch'+(rows.length===1?'':'es')+'. '+rows.filter(r=>r.review&&r.review<=today).length+' batch(es) due for a stock review.';
   out.innerHTML=rows.map(r=>'<div class="ff-review-row"><div><b>'+esc(r.name)+'</b><div class="small">'+r.portions+' portion'+(r.portions===1?'':'s')+' · '+ffFreezerReserved(r.id)+' reserved · Frozen '+esc(r.frozen)+(r.review?' · '+(r.review<=today?'Review due ':'Review on ')+esc(r.review):'')+'</div></div><div><button class="soft" type="button" data-ff-freezer-use="'+esc(r.id)+'" '+(!active?'disabled':'')+'>Remove 1 portion</button> <button class="soft" type="button" data-ff-freezer-remove="'+esc(r.id)+'" '+(!active?'disabled':'')+'>Remove batch</button></div></div>').join('')||'<p class="small">No cooked portions logged yet.</p>';
 }
 {const form=document.getElementById('ffFreezerForm'),list=document.getElementById('ffFreezerList');if(form&&list){
   form.addEventListener('submit',event=>{
     event.preventDefault();if(!active)return;
     const rows=ffNormalizeFreezer(state.freezerMeals),name=document.getElementById('ffFreezerName'),portions=document.getElementById('ffFreezerPortions'),frozen=document.getElementById('ffFreezerFrozen'),review=document.getElementById('ffFreezerReview');
     const id='fz-'+(typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
     const entry={id,name:name.value,portions:Number(portions.value),frozen:frozen.value,review:review.value||null};
     if(rows.length>=100||!name.value.trim()||review.value&&(!ffDateKey(review.value)||review.value<frozen.value)||ffNormalizeFreezer([entry]).length!==1){showToast('Check the batch name, portion count and dates. Up to 100 batches can be stored.');return;}
     state.freezerMeals=ffNormalizeFreezer([...rows,entry]);save();name.value='';portions.value='1';review.value='';ffRenderFreezer();ffRenderFreezerPlan();showToast('Cooked batch logged separately from the shopping basket.');
   });
   form.addEventListener('change',()=>{const f=document.getElementById('ffFreezerFrozen'),r=document.getElementById('ffFreezerReview');r.min=f.value;});
   list.addEventListener('click',event=>{
     if(!active)return;const use=event.target.closest?.('[data-ff-freezer-use]'),remove=event.target.closest?.('[data-ff-freezer-remove]');
     const reserved=ffFreezerValidDinners().filter(x=>!x.eaten);if(reserved.some(x=>use?.dataset.ffFreezerUse===x.batchId||remove?.dataset.ffFreezerRemove===x.batchId)){showToast('Release the dinner reservation or mark it eaten before editing that batch.');return;}
     if(use){const next=ffFreezerConsume(state.freezerMeals,use.dataset.ffFreezerUse,1);if(!next)return;state.freezerMeals=next;}
     else if(remove){if(!window.confirm('Remove this batch from your freezer log?'))return;state.freezerMeals=ffNormalizeFreezer(state.freezerMeals).filter(x=>x.id!==remove.dataset.ffFreezerRemove);}
     else return;save();ffRenderFreezer();ffRenderFreezerPlan();
   });
 }}
 // Receipt-period analysis uses entered amounts, not inferred savings or a payment ledger.
 function ffReceiptPeriod(rows,days,today=ffTodayKey()){
   if(![30,90].includes(days)||!ffDateKey(today))return null;
   const end=Date.parse(today+'T00:00:00Z'),start=end-(days-1)*86400000;
   const valid=normaliseReceipts(rows).filter(r=>{const day=ffDateKey(r.date.slice(0,10));if(!day)return false;const stamp=Date.parse(day+'T00:00:00Z');return stamp>=start&&stamp<=end;});
   const sum=valid.reduce((s,r)=>({actual:s.actual+r.actual,budget:s.budget+r.budget,estimate:s.estimate+r.estimate}),{actual:0,budget:0,estimate:0});
   return {...sum,count:valid.length,budgetDifference:sum.budget-sum.actual,estimateDifference:sum.estimate-sum.actual,mean:valid.length?Math.round(sum.actual/valid.length):null};
 }
 function ffRenderPlusReceiptInsights(){
   const out=document.getElementById('ffPlusReceiptInsights'),period=document.getElementById('ffPlusReceiptPeriod');if(!out||!period)return;
   const allowed=!!state&&!!active&&FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true;
   period.disabled=!allowed;out.textContent='';
   if(!allowed){out.textContent='Plus unlocks a 30- and 90-day view of your entered shopping totals. Your individual checkout records remain free.';return;}
   const days=Number(period.value),r=ffReceiptPeriod(state.receiptHistory,days);
   if(!r?.count){out.textContent='No final checkout totals recorded in this period. Use the shopping trolley to record them.';return;}
   const delta=(n,label)=>n===0?'Matches '+label:money(Math.abs(n)/100)+(n>0?' below ':' above ')+label;
   out.innerHTML='<p><b>'+money(r.actual/100)+'</b> entered across '+r.count+' recorded shop'+(r.count===1?'':'s')+' · last '+days+' days</p><div class="ff-review-row"><span>Average recorded shop</span><b>'+money(r.mean/100)+'</b></div><div class="ff-review-row"><span>Combined starting budgets '+money(r.budget/100)+'</span><b>'+esc(delta(r.budgetDifference,'budget'))+'</b></div><div class="ff-review-row"><span>Combined starting estimates '+money(r.estimate/100)+'</span><b>'+esc(delta(r.estimateDifference,'estimate'))+'</b></div><p class="small">Based only on saved checkout records (up to 52), which may not cover every shop. A budget underspend is not proof that Farefully saved that amount. Membership cost is not deducted; your actual subscription or gift status may differ.</p>';
 }
 {const period=document.getElementById('ffPlusReceiptPeriod');if(period)period.addEventListener('change',ffRenderPlusReceiptInsights);}

function renderPantryHighlights(){
  const el=document.getElementById('pantryHighlights');if(!el)return;
  const icons={Produce:'🥕',Dairy:'🥛',Meat:'🍗',Fish:'🐟',Frozen:'❄️',Bakery:'🍞','Plant protein':'🌱','Dairy alternatives':'🌿',Cupboard:'🥫',Breakfast:'🥣',Snacks:'🍎'};
  const rows=Object.entries(state.pantry||{}).filter(([,q])=>q>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
  el.innerHTML=rows.length?rows.map(([id,q])=>`<div class="use"><div class="foodicon">${icons[P[id]?.c]||'🥫'}</div><b>${esc(P[id]?.n||id)}</b><div class="small">In pantry · ${esc(fmtQty(id,q))}</div></div>`).join(''):'<div class="card" style="grid-column:1/-1;padding:14px"><b>Nothing in your pantry yet</b><div class="small" style="margin-top:4px">Add what you already have and Farefully will deduct it from the basket.</div></div>'
}
// A single meal at a time: saved pantry stock is not consumed by browsing suggestions.
function cupboardMealQuote(m,retailer=selectedRetailer(),stock=state.pantry){
 if(!m||hardBlocked(m))return null;
 const ingredients=Object.entries(effectiveIngredients(m.i)),factor=pf(),missing=[];
 if(!ingredients.length||!Number.isFinite(factor)||factor<=0)return null;
 let total=0,covered=0;
 for(const [id,q] of ingredients){
  const p=P[id],required=q*factor;
  if(!p||!Number.isFinite(p.pack)||p.pack<=0||!Number.isFinite(required)||required<=0)return null;
  const have=Math.max(0,Number(stock?.[id])||0),short=Math.max(0,required-have);
  if(short<=1e-8){covered++;continue}
  const packs=Math.ceil(short/p.pack-1e-10),line=Math.round(packs*retailerItemPrice(id,retailer)*100);
  if(!Number.isFinite(line)||line<0)return null;
  total+=line;missing.push({id,short,packs,line});
 }
 return {id:m.id,name:m.n,time:m.t,covered,count:ingredients.length,missing,total,fit:fitScore(m)};
}
function cupboardMealOptions(maxPennies,useFirst=''){
 if(!Number.isSafeInteger(maxPennies)||maxPennies<0)return [];
 const shop=selectedRetailer();
 if(useFirst&&(!P[useFirst]||!(Number(state.pantry[useFirst])>0)))return [];
 return allDinners().filter(m=>!useFirst||Number(effectiveIngredients(m.i)[useFirst])>0).map(m=>cupboardMealQuote(m,shop)).filter(x=>x&&x.total<=maxPennies)
  .sort((a,b)=>a.total-b.total||b.covered/b.count-a.covered/a.count||b.fit-a.fit||a.time-b.time||a.name.localeCompare(b.name));
}
function renderCupboardMeals(){
 const out=document.getElementById('cupboardMealResults'),limit=document.getElementById('cupboardMealLimit');
 if(!out||!limit)return;
 if(!state.setupComplete||!state.dietComplete||!state.tasteComplete){out.textContent='Finish household setup so meals respect your dietary needs and preferences.';return}
 const cash=actualPennies(limit.value);
 if(cash===null){out.textContent='Enter a valid top-up budget, including £0 if you cannot spend anything.';return}
 const first=document.getElementById('ffUseFirstIngredient');let useFirst='';
 if(first){const keys=Object.keys(state.pantry||{}).filter(k=>P[k]&&Number(state.pantry[k])>0).sort((a,b)=>P[a].n.localeCompare(P[b].n));const previous=first.value;first.innerHTML='<option value="">Any pantry ingredient</option>'+keys.map(k=>'<option value="'+esc(k)+'">'+esc(P[k].n)+' · '+esc(fmtQty(k,state.pantry[k]))+'</option>').join('');first.value=keys.includes(previous)?previous:'';useFirst=first.value;}
 const choices=cupboardMealOptions(cash,useFirst);
 if(!choices.length){out.textContent='No suitable dinner found for the selected ingredient and top-up estimate. Check pantry quantities or change the filter or budget. No dietary exclusions have been relaxed.';return}
 out.innerHTML='<p class="small">'+choices.length+' suitable dinner option(s) · showing up to 10 · '+esc(selectedRetailer())+' modelled pack prices</p>'+choices.slice(0,10).map(x=>{
 const missing=x.missing.map(y=>esc(P[y.id].n)+' — need '+esc(fmtQty(y.id,y.short))+'; buy '+y.packs+' × '+esc(shoppingPackLabel(y.id,P[y.id].pack,P[y.id].u))+' ('+money(y.line/100)+')').join('</li><li>');
 return '<div style="padding:12px 0;border-top:1px solid #e5ede4"><b>'+esc(x.name)+'</b><div class="small">'+x.time+' min · '+x.covered+' of '+x.count+' ingredients fully covered</div><p style="font-weight:750;margin:5px 0">'+(x.total===0?'£0 estimated top-up · all listed ingredients covered':money(x.total/100)+' estimated top-up')+'</p>'+(missing?'<details><summary>Missing ingredients and packs</summary><ul><li>'+missing+'</li></ul></details>':'')+'<button type="button" class="soft" style="margin-top:7px" data-ff-action="open-cupboard-recipe" data-meal-id="'+esc(x.id)+'">View recipe</button></div>';
 }).join('');
}
{const useFirst=document.getElementById('ffUseFirstIngredient');if(useFirst)useFirst.addEventListener('change',renderCupboardMeals);}
function openCupboardRecipe(id){
 const m=allDinners().find(x=>x.id===id);
 if(!m||hardBlocked(m)){showToast('This recipe is no longer suitable. Check your pantry options again.');return}
 recipeIndex=-1;showRecipe(m);
}
function renderPantryPicker(){
  const search=(document.getElementById('pantrySearch')?.value||'').trim().toLowerCase();
  const rows=pantryRows();
  const cats=['All',...Array.from(new Set(rows.map(x=>x.category)))];
  const catEl=document.getElementById('pantryCats');
  if(catEl)catEl.innerHTML=cats.map(c=>`<button class="pantrycat ${c===pantryCategory?'on':''}" data-ff-action="pantry-category" data-category="${esc(c)}">${esc(c)}</button>`).join('');
  let filtered=rows.filter(x=>(pantryCategory==='All'||x.category===pantryCategory)&&(!search||x.name.toLowerCase().includes(search)||x.category.toLowerCase().includes(search)));if(pantryCategory==='All'&&!search)filtered=filtered.filter(x=>x.popular).slice(0,36);
  const grid=document.getElementById('pantryGrid');
  if(grid)grid.innerHTML=filtered.map(x=>{
    const have=state.pantry[x.id]||0;
    return `<button class="pantryquick ${have?'have':''}" data-ff-action="quick-pantry" data-key="${esc(x.id)}"><b>${esc(x.name)}</b><span>${have?`Have ${fmtQty(x.id,have)}`:`<span class="plus">＋</span> ${fmtQty(x.id,x.quick)}`}</span></button>`
  }).join('')||'<div class="pantryempty" style="grid-column:1/-1">No ingredients match that search.</div>';
  const cur=document.getElementById('pantryCurrent');
  if(cur){
    const entries=Object.entries(state.pantry).filter(([,q])=>q>0).sort((a,b)=>(P[a[0]]?.n||a[0]).localeCompare(P[b[0]]?.n||b[0]));
    cur.innerHTML=entries.length?entries.map(([id,q])=>`<div class="pantrypill"><div><b>${esc(P[id]?.n||id)}</b><div class="small">${PANTRY_META[id]?.[1]||P[id]?.c||'Other'}</div></div><div style="display:flex;align-items:center;gap:8px"><span class="qty">${fmtQty(id,q)}</span><button data-ff-action="remove-pantry" data-key="${esc(id)}">Remove</button></div></div>`).join(''):'<div class="pantryempty">Nothing added yet. Try eggs, milk, bread, pasta or frozen peas.</div>'
  }
  const sel=document.getElementById('pantryIng');
  if(sel&&!sel.options.length)sel.innerHTML=rows.map(x=>`<option value="${x.id}">${esc(x.name)} (${x.unit})</option>`).join('');
  updatePantryUnit()
}
function addPantry(){
  const k=document.getElementById('pantryIng').value,q=+document.getElementById('pantryQty').value;
  if(!k||!Number.isFinite(q)||q<=0){showToast('Enter a quantity above zero');return}
  state.pantry[k]=(state.pantry[k]||0)+q;
  calc();render();showToast(P[k].n+' added to pantry')
}
function removePantry(k){delete state.pantry[k];calc();render();showToast('Removed from pantry')}
// Shopping Companion: additional essentials, in-store filters and honest online handoff.
// Extras stay separate from recipe calculations and have no modelled price.
let shoppingMode='store',shoppingQuery='',shoppingRemainingOnly=false,shoppingOnlineRetailer=null;
const SHOP_ONLINE_STORES=Object.freeze({
  'Tesco':'https://www.tesco.com/shop/en-GB/landing/groceries',
  'Asda':'https://www.asda.com/',
  "Sainsbury's":'https://www.sainsburys.co.uk/gol-ui/groceries',
  'Morrisons':'https://groceries.morrisons.com/',
  'Ocado':'https://www.ocado.com/',
  'Waitrose':'https://www.waitrose.com/ecom/shop/browse/groceries'
});
// An optional household allowance for unpriced extras; never presented as retailer pricing.
function normaliseExtrasAllowance(value){
  return typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=5000?Math.round(value*100)/100:0;
}
function familyAllowanceTotal(values){
 if(!Array.isArray(values)||values.length!==6)return null;
 let pennies=0;
 for(const value of values){
  const text=String(value??'').trim();
  if(!text)continue;
  if(!/^\d+(?:\.\d{1,2})?$/.test(text))return null;
  const p=Math.round(Number(text)*100);
  if(!Number.isSafeInteger(p)||p<0||p>500000)return null;
  pennies+=p;
 }
 return pennies<=500000?pennies/100:null;
}
function updateFamilyAllowancePreview(apply=false){
 const output=document.getElementById('ffFamilyAllowancePreview'),button=document.getElementById('ffFamilyAllowanceUse'),field=document.getElementById('extrasAllowance');
 if(!output||!button||!field)return;
 const values=Array.from({length:6},(_,i)=>document.getElementById('ffFamilyCost'+i)?.value??'');
 const total=familyAllowanceTotal(values);
 button.disabled=total===null;
 if(total===null){output.textContent='Enter valid amounts, totalling no more than £5,000.';return;}
 const remaining=Math.round((Number(state?.budget||0)-total)*100)/100;
 output.textContent='Other shopping allowance: '+money(total)+' · '+(remaining>=0?money(remaining)+' available for planned meals':money(-remaining)+' over your entire budget before planned meals')+'.';
 if(apply){field.value=total.toFixed(2);output.textContent+=' Total copied below. Select Save allowance to keep it.';}
}
for(let i=0;i<6;i++){const el=document.getElementById('ffFamilyCost'+i);if(el)el.addEventListener('input',()=>updateFamilyAllowancePreview());}
{const el=document.getElementById('ffFamilyAllowanceUse');if(el)el.addEventListener('click',()=>updateFamilyAllowancePreview(true));}
function mealBudgetTarget(){return Math.max(0,Math.round((state.budget-normaliseExtrasAllowance(state.extrasAllowance))*100)/100)}
function wholeShopBudgetEstimate(recipeTotal,allowance,target){
  const recipes=Math.max(0,Math.round((Number(recipeTotal)||0)*100));
  const extras=Math.round(normaliseExtrasAllowance(allowance)*100);
  const budget=Math.max(0,Math.round((Number(target)||0)*100));
  return {combined:(recipes+extras)/100,remaining:(budget-recipes-extras)/100};
}
function renderWholeShopBudget(hasPlan){
  const form=document.getElementById('wholeShopBudgetForm'),field=document.getElementById('extrasAllowance'),output=document.getElementById('wholeShopBudgetResult');
  if(!form||!field||!output)return;
  const allowance=normaliseExtrasAllowance(state.extrasAllowance);
  field.value=String(allowance);
  if(!hasPlan){output.textContent='Build a meal plan to compare your full shopping estimate.';return}
  const result=wholeShopBudgetEstimate(state.total,allowance,state.budget);
  output.textContent='Meal ingredient target: '+money(mealBudgetTarget())+' · Combined estimate: '+money(result.combined)+' · '+(result.remaining<0?money(-result.remaining)+' above target':money(result.remaining)+' remaining within target')+'. Includes your manual allowance, not actual checkout spend.';
}
function saveExtrasAllowance(){
  if(!state||!active)return;
  const field=document.getElementById('extrasAllowance');
  const value=field?.value===''?0:Number(field?.value);
  if(!Number.isFinite(value)||value<0||value>5000){showToast('Enter an allowance from £0 to £5,000');return}
  state.extrasAllowance=normaliseExtrasAllowance(value);
  save();render();showToast('Allowance saved. Rebuild your plan to use the new meal budget.');
}
function validShoppingExtras(){
 return Array.isArray(state?.shoppingExtras)
   ?state.shoppingExtras.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string')
   :[];
}
function renderShoppingExtras(){
 const extras=validShoppingExtras(),basket=document.getElementById('basketGroups');
 if(!basket||!extras.length)return;
 const collected=extras.filter(x=>state.checked['extra:'+x.id]).length;
 const block=document.createElement('div');
 block.className='aisle card';block.dataset.shoppingExtras='true';
 block.innerHTML=`<div class="aisletop"><h3>Everyday extras</h3><b class="small">${collected}/${extras.length} collected</b></div>`
 +extras.map(x=>{
   const checked=!!state.checked['extra:'+x.id];
   return `<div class="shoprow ${checked?'done':''}" data-shop-name="${esc((x.name+' '+(x.qty||'')).toLowerCase())}" data-shop-checked="${checked?'1':'0'}">
    <button type="button" class="check" aria-pressed="${checked}" aria-label="Mark ${esc(x.name)} ${checked?'still needed':'collected'}" data-ff-action="toggle-shopping-extra" data-id="${esc(x.id)}">${checked?'✓':''}</button>
    <div class="shop-extra-name"><b>${esc(x.name)}</b><div class="small">${esc(x.qty||'Extra item')} · added by you · no price estimate</div></div>
    <button type="button" class="shopping-extra-remove" aria-label="Remove ${esc(x.name)}" data-ff-action="remove-shopping-extra" data-id="${esc(x.id)}">Remove</button>
   </div>`;
 }).join('');
 basket.append(block);
}
function applyShoppingFilters(){
 const basket=document.getElementById('basketGroups');
 if(!basket)return;
 const term=shoppingMode==='store'?shoppingQuery.toLocaleLowerCase().trim():'';
 const hideCollected=shoppingMode==='online'||shoppingRemainingOnly;
 let visible=0;
 basket.querySelectorAll('.aisle').forEach(aisle=>{
   let groupVisible=0;
   aisle.querySelectorAll('.shoprow').forEach(row=>{
     const match=(!term||row.dataset.shopName?.toLocaleLowerCase().includes(term))
         &&(!hideCollected||row.dataset.shopChecked!=='1');
     row.hidden=!match;if(match){groupVisible++;visible++}
   });
   aisle.hidden=groupVisible===0;
 });
 let empty=document.getElementById('basketFilterEmpty');
 if(!empty){empty=document.createElement('div');empty.id='basketFilterEmpty';basket.append(empty)}
 empty.hidden=visible>0;
 if(!visible)empty.textContent='Nothing to show here. Try another search or untick “Show only items still needed”.';
}
// Free actual-spend ledger. Store integer pennies, never infer checkout prices.
function actualPennies(value){
 const v=String(value??'').trim();
 if(!/^\d{1,5}(?:\.\d{1,2})?$/.test(v))return null;
 const n=Math.round(Number(v)*100);return n<=5000000?n:null;
}
function validPennies(n){return Number.isSafeInteger(n)&&n>=0&&n<=5000000}
function normaliseTrolley(t){
 if(!t||!validPennies(t.budget)||!validPennies(t.estimate)||!Array.isArray(t.lines))return null;
 const seen=new Set();
 const lines=t.lines.filter(x=>x&&typeof x.key==='string'&&typeof x.name==='string'&&validPennies(x.pennies)&&!seen.has(x.key)&&seen.add(x.key)).slice(0,150).map(x=>({key:x.key.slice(0,100),name:x.name.slice(0,100),pennies:x.pennies}));
 return {budget:t.budget,estimate:t.estimate,retailer:String(t.retailer||'').slice(0,60),lines};
}
function normaliseReceipts(rows){
 return (Array.isArray(rows)?rows:[]).filter(x=>x&&typeof x.date==='string'&&validPennies(x.budget)&&validPennies(x.estimate)&&validPennies(x.actual)).slice(0,52).map(x=>({date:x.date.slice(0,30),budget:x.budget,estimate:x.estimate,actual:x.actual,retailer:String(x.retailer||'').slice(0,60)}));
}
function trolleyTotal(t=state.trolley){return (t?.lines||[]).reduce((sum,x)=>sum+x.pennies,0)}
function trolleyChoices(){
 const items=Object.keys(state.basket||{}).filter(k=>P[k]).map(k=>({key:k,name:P[k].n}));
 for(const x of validShoppingExtras())items.push({key:'extra:'+x.id,name:x.name});
 for(const x of state.trolley?.lines||[])if(!items.some(y=>y.key===x.key))items.push({key:x.key,name:x.name});
 return items;
}
function startActualTrolley(){
 if(state.trolley)return;
 if(!state.plan.length&&!validShoppingExtras().length){showToast('Build a shopping list first.');return}
 state.trolley={budget:Math.round(state.budget*100),estimate:Math.round(wholeShopBudgetEstimate(state.total,state.extrasAllowance,state.budget).combined*100),retailer:selectedRetailer(),lines:[]};
 save();renderActualTrolley();showToast('New trolley started. Enter the full price for each item line.');
}
function setActualLine(key,pennies){
 const item=trolleyChoices().find(x=>x.key===key);
 if(!state.trolley||!item||!validPennies(pennies))return false;
 const lines=state.trolley.lines,existing=lines.find(x=>x.key===key);
 if(existing){existing.pennies=pennies;existing.name=item.name}
 else if(lines.length<150)lines.push({key,name:item.name,pennies});
 else return false;
 return true;
}
function saveActualLine(){
 const key=document.getElementById('actualItem').value,field=document.getElementById('actualItemPrice'),p=actualPennies(field.value);
 if(p===null||!setActualLine(key,p)){showToast('Choose an item and enter its total price in pounds and pence.');return}
 field.value='';save();renderActualTrolley();showToast('Trolley price saved.');
}
function removeActualLine(key){
 if(!state.trolley)return;
 state.trolley.lines=state.trolley.lines.filter(x=>x.key!==key);save();renderActualTrolley();
}
function recordActualReceipt(pennies,date=new Date().toISOString()){
 if(!state.trolley||!validPennies(pennies))return false;
 const t=state.trolley;
 state.receiptHistory=normaliseReceipts([{date,budget:t.budget,estimate:t.estimate,actual:pennies,retailer:t.retailer},...(state.receiptHistory||[])]);
 state.trolley=null;return true;
}
function finishActualTrolley(){
 const field=document.getElementById('actualReceiptTotal'),p=actualPennies(field.value);
 if(p===null||!state.trolley){showToast('Enter the final amount actually paid.');return}
 if(!window.confirm('Save the final shop total and close this trolley?'))return;
 if(recordActualReceipt(p)){field.value='';save();renderActualTrolley();showToast('Final shop total recorded.')}
}
function discardActualTrolley(){
 if(!state.trolley||!window.confirm('Discard this trolley and its entered prices? Saved receipts will remain.'))return;
 state.trolley=null;save();renderActualTrolley();
}
function renderActualTrolley(){
 renderReceiptComparison();renderBasketReview();renderPackedLunchMode();renderBudgetRescue();renderPayday();personalPriceEditor();renderFavourites();
 const start=document.getElementById('startActualTrolley'),controls=document.getElementById('actualTrolleyControls'),msg=document.getElementById('actualTrolleySummary'),items=document.getElementById('actualItem'),lines=document.getElementById('actualTrolleyLines'),history=document.getElementById('actualReceiptHistory');
 if(!start||!controls||!msg||!items||!lines||!history)return;
 const t=state.trolley,total=trolleyTotal();
 start.hidden=!!t;controls.hidden=!t;
 if(t){
  const previous=items.value,choices=trolleyChoices();
  items.innerHTML='<option value="">Choose shopping item</option>'+choices.map(x=>'<option value="'+esc(x.key)+'">'+esc(x.name)+'</option>').join('');
  if(choices.some(x=>x.key===previous))items.value=previous;
  const left=t.budget-total,unpriced=choices.filter(x=>!t.lines.some(y=>y.key===x.key)).length;
  msg.textContent='Entered trolley total: '+money(total/100)+' · '+money(Math.abs(left)/100)+(left<0?' over':' remaining from')+' your starting budget of '+money(t.budget/100)+'. '+unpriced+' list items without entered prices. '+(left<0?'Budget exceeded. ':left<=t.budget*.1?'Budget nearly used. ':'')+' Only entered prices count; unpriced items and discounts may change the final total.';
  lines.innerHTML=t.lines.map(x=>'<div style="display:flex;align-items:center;gap:8px;justify-content:space-between;padding:6px 0"><span>'+esc(x.name)+' · '+money(x.pennies/100)+'</span><button type="button" class="soft" data-ff-action="remove-actual-line" data-key="'+esc(x.key)+'">Remove</button></div>').join('');
 }else{msg.textContent='Start a trolley to track what you actually spend, including everyday extras. Your meal-plan estimate stays separate.';lines.innerHTML=''}
 const records=state.receiptHistory||[];
 history.innerHTML=records.length?records.slice(0,8).map(x=>{const d=new Date(x.date),label=Number.isNaN(d.getTime())?'Saved shop':d.toLocaleDateString('en-GB');const diff=x.budget-x.actual;return '<div style="padding:8px 0;border-top:1px solid #e5ede4"><b>'+esc(label)+' · '+esc(x.retailer)+' · '+money(x.actual/100)+'</b><div class="small">'+money(Math.abs(diff)/100)+(diff<0?' over':' below')+' starting budget · starting estimate '+money(x.estimate/100)+'</div></div>'}).join(''):'No final shop totals recorded yet.';
}
function refreshShoppingAssistant(){
 const basket=state.basket||{},keys=Object.keys(basket).filter(k=>P[k]);
 const extras=validShoppingExtras();
 const count=keys.length+extras.length;
 const checked=keys.filter(k=>state.checked[k]).length+extras.filter(x=>state.checked['extra:'+x.id]).length;
 const percent=count?Math.round(100*checked/count):0;
 const collectedEstimated=keys.filter(k=>state.checked[k]).reduce((sum,k)=>sum+(+basket[k].line||0),0);
 const remainingEstimated=Math.max(0,(+state.total||0)-collectedEstimated);
 const label=document.getElementById('shopProgressLabel');
 if(label)label.textContent=count?`${checked} of ${count} items collected`:'Your list is ready when your meal plan is';
 const reset=document.getElementById('shopResetChecks');if(reset)reset.disabled=checked===0;
 const percentLabel=document.getElementById('shopProgressPct');if(percentLabel)percentLabel.textContent=percent+'%';
 const bar=document.getElementById('shopProgressBar');if(bar)bar.setAttribute('aria-valuenow',String(percent));
 const fill=document.getElementById('shopProgressFill');if(fill)fill.style.width=percent+'%';
 const estimate=document.getElementById('shopSpendEstimate');
 if(estimate)estimate.textContent=`${money(collectedEstimated)} collected · ${money(remainingEstimated)} still needed (estimated groceries only; excludes extras)`;
 renderActualTrolley();
 const storePanel=document.getElementById('shoppingStorePanel'),onlinePanel=document.getElementById('shoppingOnlinePanel');
 if(storePanel)storePanel.hidden=shoppingMode!=='store';
 if(onlinePanel)onlinePanel.hidden=shoppingMode!=='online';
 for(const [id,mode] of [['shopModeStore','store'],['shopModeOnline','online']]){
   const btn=document.getElementById(id);if(btn){btn.classList.toggle('on',shoppingMode===mode);btn.setAttribute('aria-pressed',String(shoppingMode===mode))}
 }
 if(!shoppingOnlineRetailer){
   const preferred=selectedRetailer();
   shoppingOnlineRetailer=SHOP_ONLINE_STORES[preferred]?preferred:'Tesco';
 }
 const selector=document.getElementById('shopOnlineRetailer');
 if(selector&&selector.value!==shoppingOnlineRetailer)selector.value=shoppingOnlineRetailer;
 const link=document.getElementById('shopOpenRetailer');
 if(link&&SHOP_ONLINE_STORES[shoppingOnlineRetailer]){
   link.href=SHOP_ONLINE_STORES[shoppingOnlineRetailer];
   link.textContent='Open '+shoppingOnlineRetailer+' groceries ↗';
 }
}
// Plus pack-and-waste review: server-side entitlement and saved-household data.
// This is an advisory review, not a replacement for the free shopping list.
let plusPackReviewPending=false;
async function shoppingReviewPacks(){
  const output=document.getElementById('plusBasketResult');
  const button=document.getElementById('plusBasketReviewButton');
  if(!output||plusPackReviewPending)return;
  if(!CLOUD_READY||!CLOUD_CLIENT||!active){output.textContent='Sign in and open a saved household to review pack estimates.';return}
  const hints=Object.keys(state.basket||{}).filter(id=>P[id]&&Number.isFinite(+P[id].pack)&&+P[id].pack>0)
    .slice(0,160).map(id=>({id,pack:P[id].pack,unit:P[id].u}));
  if(!hints.length){output.textContent='Build a meal plan and shopping list first.';return}
  plusPackReviewPending=true;
  if(button)button.disabled=true;
  output.textContent='Checking saved basket and Farefully Plus access…';
  try{
    // The review runs against the user's persisted cloud profile, not untrusted browser totals.
    if(CLOUD_SAVING){output.textContent='Your list is still saving. Wait for cloud sync and try again.';return}
    if(Object.keys(CLOUD_OUTBOX||{}).length)await cloudFlush();
    if(CLOUD_CONFLICT_ID||Object.keys(CLOUD_OUTBOX||{}).length){
      output.textContent='Save your household to the cloud before reviewing. Your local list has not been changed.';return;
    }
    const {data,error}=await CLOUD_CLIENT.rpc('farefully_plus_pack_review',{
      p_source_profile_id:active,p_pack_hints:hints
    });
    if(error)throw error;
    if(!data?.eligible){
      output.innerHTML='The advanced pack-and-waste review is a <b>Farefully Plus</b> feature. Your usual shopping list stays free. <a href="plus-preview.html">Compare Free and Plus</a>.';
      return;
    }
    if(data.error){output.textContent=data.error;return}
    const reviewed=Array.isArray(data.items)?data.items:[];
    const excess=reviewed.filter(x=>Number(x.excess_quantity)>0)
      .sort((a,b)=>Number(b.excess_pct_of_pack)-Number(a.excess_pct_of_pack))
      .slice(0,8);
    if(!excess.length){
      output.textContent='No spare quantities were identified using the estimated pack sizes in this saved basket. Check actual store packs before buying.';return;
    }
    output.innerHTML='<p class="small"><b>'+excess.length+' pack-size watchpoints shown</b> · '+Number(data.lines_reviewed||0)+' grocery lines reviewed. These are modelled pack remainders, not confirmed waste or savings.</p>'
      +'<ul class="plusbasket-list">'+excess.map(x=>{
        const id=String(x.id||'');
        const name=P[id]?.n||id;
        return '<li><b>'+esc(name)+'</b><span>Need to buy '+esc(fmtQty(id,Number(x.need_to_buy)))+' · '+Number(x.pack_count)+' estimated pack(s) · <strong>'+esc(fmtQty(id,Number(x.excess_quantity)))+' potentially left over</strong></span></li>';
      }).join('')+'</ul>'
      +'<p class="small">Compare smaller packs or plan another meal to use spare ingredients. Never assume a shorter shelf life, safe substitution or actual supermarket price. Check product labels and packaging.</p>';
  }catch(err){
    console.warn('Farefully Plus pack review unavailable',err);
    output.textContent='Could not review packs right now. Your shopping list is unchanged. Please try again.';
  }finally{
    plusPackReviewPending=false;if(button)button.disabled=false;
  }
}

// Additional Plus basket tools. All reads/writes are authorised in Supabase.
// Premium preferences are saved separately; the ordinary Free basket remains unchanged.
let plusShopLoadedProfile=null,plusShopAisleOrder=[],plusShopActualSpend=null,plusShopBusy=false;
function plusShopCategories(){
  const cats=[...new Set(Object.keys(state?.basket||{}).filter(id=>P[id]).map(id=>P[id].c||'Groceries'))];
  if(plusShopLoadedProfile!==active)return cats;
  return [...cats].sort((a,b)=>{
    const aa=plusShopAisleOrder.indexOf(a),bb=plusShopAisleOrder.indexOf(b);
    return (aa<0?999:aa)-(bb<0?999:bb)||cats.indexOf(a)-cats.indexOf(b);
  });
}
async function plusShopCall(action,payload={}){
  if(!CLOUD_READY||!CLOUD_CLIENT||!active)throw Error('Sign in and open a saved household first.');
  if(CLOUD_SAVING)throw Error('Wait for the cloud-save indicator, then try again.');
  if(Object.keys(CLOUD_OUTBOX||{}).length)await cloudFlush();
  if(CLOUD_CONFLICT_ID||Object.keys(CLOUD_OUTBOX||{}).length)throw Error('Your shopping list has unsynced changes. Save them before using Plus tools.');
  const {data,error}=await CLOUD_CLIENT.rpc('farefully_plus_shopping_tools',{
    p_source_profile_id:active,p_action:action,p_payload:payload
  });
  if(error)throw Error('Plus shopping tools are temporarily unavailable.');
  if(!data?.eligible)throw Error('Farefully Plus is required. Your everyday shopping list remains free.');
  if(data.error)throw Error(String(data.error));
  return data;
}
async function plusShopLoadPrefs(force=false){
  if(!force&&plusShopLoadedProfile===active)return;
  const profileAtStart=active,data=await plusShopCall('get_preferences');
  if(profileAtStart!==active)throw Error('Household changed. Please try again.');
  plusShopLoadedProfile=profileAtStart;
  plusShopAisleOrder=Array.isArray(data.aisle_order)?data.aisle_order.filter(x=>typeof x==='string').slice(0,35):[];
  plusShopActualSpend=data.actual_spend==null?null:Number(data.actual_spend);
  if(!Number.isFinite(plusShopActualSpend))plusShopActualSpend=null;
}
function plusShopSpendSummary(){
  const output=document.getElementById('plusSpendResult');
  if(!output)return;
  if(plusShopLoadedProfile!==active){output.textContent='Your last recorded spend will appear when you open the Plus tools.';return;}
  const input=document.getElementById('plusActualSpend');
  if(input&&document.activeElement!==input)input.value=plusShopActualSpend==null?'':String(plusShopActualSpend);
  if(plusShopActualSpend===null){
    output.textContent='No actual grocery spend saved for this household. Your regular basket estimate is still available.';return;
  }
  const estimate=Number(state.total||0);
  const diff=plusShopActualSpend-estimate;
  output.textContent='Your entered spend: '+money(plusShopActualSpend)
    +' · Current model basket estimate: '+money(estimate)
    +' · '+money(Math.abs(diff))+(diff>=0?' above':' below')+' the estimate. '
    +'The entered spend may relate to a different plan and can include extras; this is not a verified retailer price.';
}
async function plusShopSavePrefs(order,actual){
  const data=await plusShopCall('save_preferences',{
    aisle_order:order,actual_spend:actual===null?null:Number(actual).toFixed(2)
  });
  plusShopLoadedProfile=active;
  plusShopAisleOrder=Array.isArray(data.aisle_order)?data.aisle_order:[];
  plusShopActualSpend=data.actual_spend===null?null:Number(data.actual_spend);
}
async function plusShopSaveSpend(){
  const result=document.getElementById('plusSpendResult'),input=document.getElementById('plusActualSpend');
  if(!result||!input||plusShopBusy)return;
  const value=input.value.trim();
  if(value&&!/^\d{1,8}(?:\.\d{1,2})?$/.test(value)){
    result.textContent='Enter a valid amount in pounds, with up to two decimal places.';return;
  }
  plusShopBusy=true;result.textContent='Saving your entered spend…';
  try{
    await plusShopLoadPrefs();
    await plusShopSavePrefs(plusShopAisleOrder,value===''?null:Number(value));
    plusShopSpendSummary();
  }catch(err){result.textContent=err.message||'Unable to save your spend.'}
  finally{plusShopBusy=false}
}
function plusShopRenderAisleControls(){
  const out=document.getElementById('plusAisleResult');if(!out)return;
  const list=plusShopCategories();
  if(!list.length){out.textContent='Build a shopping list first.';return;}
  out.innerHTML='<p>Use the arrows to organise your saved aisles. The ordinary shopping items and quantities are unchanged.</p>'
    +list.map((cat,i)=>'<div class="plus-aisle-row"><b>'+esc(cat)+'</b>'
      +'<span class="plus-aisle-controls">'
      +'<button type="button" aria-label="Move '+esc(cat)+' earlier" data-ff-action="plus-aisle-up" data-aisle="'+esc(cat)+'" '+(i===0?'disabled':'')+'>↑</button>'
      +'<button type="button" aria-label="Move '+esc(cat)+' later" data-ff-action="plus-aisle-down" data-aisle="'+esc(cat)+'" '+(i===list.length-1?'disabled':'')+'>↓</button>'
      +'</span></div>').join('')
    +'<p class="small">Aisle sequence is saved to your Farefully account and can differ from your supermarket layout.</p>';
}
async function plusShopOpenAisles(){
  const out=document.getElementById('plusAisleResult');if(!out||plusShopBusy)return;
  plusShopBusy=true;out.textContent='Checking membership and loading aisle order…';
  try{await plusShopLoadPrefs(true);plusShopRenderAisleControls();plusShopSpendSummary();render();}
  catch(err){out.textContent=err.message||'Aisle order is unavailable.'}
  finally{plusShopBusy=false}
}
async function plusShopMoveAisle(category,delta){
  const out=document.getElementById('plusAisleResult');if(!out||plusShopBusy)return;
  if(plusShopLoadedProfile!==active){out.textContent='Open your aisles to load your saved settings.';return}
  const order=plusShopCategories(),i=order.indexOf(category),j=i+delta;
  if(i<0||j<0||j>=order.length)return;
  [order[i],order[j]]=[order[j],order[i]];
  plusShopBusy=true;
  try{
    await plusShopSavePrefs(order,plusShopActualSpend);
    render();plusShopRenderAisleControls();
  }catch(err){out.textContent=err.message||'Unable to save aisle order.'}
  finally{plusShopBusy=false}
}
function plusShopWeekNeeds(){
  if(!state||state.plan?.length!==14)return [];
  const weeks=[{},{}],factor=pf();
  for(let day=0;day<14;day++){
    const target=weeks[day<7?0:1];
    add(target,ffCookOnceDayNeed(day,factor));
  }
  const all=new Set([...Object.keys(weeks[0]),...Object.keys(weeks[1])]);
  return [...all].filter(id=>P[id]&&Number(P[id].pack)>0).slice(0,160).map(id=>({
    id,unit:P[id].u,pack:P[id].pack,
    week1:Number((weeks[0][id]||0).toFixed(4)),
    week2:Number((weeks[1][id]||0).toFixed(4))
  }));
}
async function plusShopSplitFortnight(){
  const out=document.getElementById('plusSplitResult');if(!out||plusShopBusy)return;
  if(state?.plan?.length!==14){out.textContent='Build a fourteen-day plan first, then split it into two shopping visits.';return;}
  const lines=plusShopWeekNeeds();
  if(!lines.length){out.textContent='No ingredient list found. Try regenerating the shopping list.';return;}
  plusShopBusy=true;out.textContent='Reviewing both weeks against your saved household…';
  try{
    const data=await plusShopCall('split_fortnight',lines);
    const valid=Array.isArray(data.items)?data.items:[];
    if(!valid.length){out.textContent='No shopping lines were matched to your saved plan. Wait for cloud sync and try again.';return;}
    const makeWeek=(number,key,packs)=>'<div><b>Shop '+number+' · days '+(number===1?'1–7':'8–14')+'</b>'
      +'<ul>'+valid.filter(x=>Number(x[key])>0).map(x=>{
        const id=String(x.id||'');
        return '<li>'+esc(P[id]?.n||id)+' · '+esc(fmtQty(id,Number(x[key])))
          +' needed ('+Number(x[packs])+' estimated '+(Number(x[packs])===1?'pack':'packs')+')</li>';
      }).join('')+'</ul></div>';
    const consolidation=valid.filter(x=>['Cupboard','Frozen'].includes(P[String(x.id||'')]?.c)
        &&Number(x.potential_duplicate_packs)>0)
      .sort((a,b)=>Number(b.potential_duplicate_packs)-Number(a.potential_duplicate_packs)).slice(0,8);
    const consolidationNote=consolidation.length
      ?'<p><b>Possible pack consolidation:</b> Some shelf-stable or frozen ingredients may not need separate full packs for each visit.</p><ul>'
        +consolidation.map(x=>'<li>'+esc(P[String(x.id||'')]?.n||String(x.id||''))+
          ' · up to '+Number(x.potential_duplicate_packs)+' extra model pack(s) when shopping separately; '+
          Number(x.combined_packs)+' combined packs estimated</li>').join('')+'</ul>'
      :'<p class="small">No potential overlapping model packs were identified for cupboard or frozen ingredients.</p>';
    out.innerHTML='<p><b>'+valid.length+' recipe ingredient lines reviewed.</b> Pantry has been applied to the first shop before the second.</p>'
      +makeWeek(1,'first_need','first_packs')
      +makeWeek(2,'second_need','second_packs')
      +consolidationNote
      +'<p class="small">This is a two-trip planning view, not two retail orders. Only consolidate packs if correct packaging, freezer capacity and safe storage allow it. Fresh or chilled items are not automatically combined. Check use-by dates, product labels and any extras on the Free shopping list.</p>';
  }catch(err){out.textContent=err.message||'Could not split your basket.'}
  finally{plusShopBusy=false}
}

function shoppingAddExtra(){
 const field=document.getElementById('shopExtraName'),quantity=document.getElementById('shopExtraQty');
 const name=field?.value.trim().replace(/\s+/g,' ').slice(0,80)||'';
 const qty=quantity?.value.trim().replace(/\s+/g,' ').slice(0,35)||'';
 if(!name){showToast('Enter the name of an extra item');return}
 if(validShoppingExtras().length>=60){showToast('Maximum 60 extra items per list');return}
 if(!Array.isArray(state.shoppingExtras))state.shoppingExtras=[];
 const id='x_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,10);
 state.shoppingExtras.push({id,name,qty});
 field.value='';quantity.value='';
 render();
 showToast(name+' added to your shopping list');
 field.focus();
}
function shoppingToggleExtra(id){
 if(!validShoppingExtras().some(x=>x.id===id))return;
 const key='extra:'+id;state.checked[key]=!state.checked[key];render();
}
function shoppingRemoveExtra(id){
 const existing=validShoppingExtras(),item=existing.find(x=>x.id===id);
 if(!item)return;
 state.shoppingExtras=existing.filter(x=>x.id!==id);
 delete state.checked['extra:'+id];render();showToast(item.name+' removed');
}
function shoppingPackLabel(id,size,unit){
 const n=Number(size);
 if(!Number.isFinite(n)||n<=0)return String(size||'pack');
 if(unit==='g')return n>=1000?(+(n/1000).toFixed(2))+'kg':n+'g';
 if(unit==='ml'){
   if(id==='milk'&&n===2272)return '4 pints (2.27L)';
   return n>=1000?(+(n/1000).toFixed(2))+'L':n+'ml';
 }
 if(unit==='each'){
   if(id==='eggs')return n+' eggs';
   if(id==='lettuce')return n===1?'whole lettuce':n+' lettuces';
   if(id==='broccoli')return n===1?'head of broccoli':n+' heads of broccoli';
   if(id==='courgettes')return n+' courgettes';
   return n+' items';
 }
 if(unit==='slice')return n+' slices';
 return n+' '+String(unit||'units');
}
function shoppingBasketItemLines(id,row){
 const item=P[id];
 if(!item)return [];
 const quote=row.live&&Array.isArray(row.liveQuote?.items)?row.liveQuote.items.filter(x=>x&&x.packs>0):[];
 if(quote.length){
   return quote.map(q=>{
     const product=liveProductName(q.row)||item.n;
     // Retailers often give egg products a weight (e.g. 328g) while the
     // actual purchasable unit is a six-pack. Use parsed count, not weight.
     const liveQty=Number(q.row?._qty)||parsePackQuantity(q.row?.packSize,item.u,product);
     const pack=(item.u==='each'||item.u==='slice')&&liveQty
       ?shoppingPackLabel(id,liveQty,item.u)
       :String(q.row?.packSize||'').trim()||(liveQty?shoppingPackLabel(id,liveQty,item.u):'pack size to verify');
     return item.n+' — '+q.packs+' × '+pack+(product.toLowerCase()!==item.n.toLowerCase()?' ('+product+')':'');
   });
 }
 return [item.n+' — '+row.packs+' × '+shoppingPackLabel(id,item.pack,item.u)+(row.personal?' (household price)':' (estimated pack size)')];
}
function shoppingListText(){
 const out=['FAREFULLY SHOPPING LIST','Items still needed',''];
 let total=0;
 const groups=new Map();
 for(const [id,row] of Object.entries(state.basket||{})){
   if(!P[id]||state.checked[id])continue;
   const cat=P[id].c||'Groceries';
   const note=(coeliacMode()&&coeliacLabelCheck(id))?' [CHECK COELIAC LABEL]':
     (wheatFreeMode()&&wheatLabelCheck(id))?' [CHECK WHEAT LABEL]':'';
   if(!groups.has(cat))groups.set(cat,[]);
   for(const itemLine of shoppingBasketItemLines(id,row))groups.get(cat).push(itemLine+note);
   total++;
 }
 const extras=validShoppingExtras().filter(x=>!state.checked['extra:'+x.id]);
 if(extras.length){groups.set('Other essentials',extras.map(x=>x.name+(x.qty?' — '+x.qty:'')));total+=extras.length}
 for(const [category,items] of groups){out.push(category.toUpperCase());items.forEach(i=>out.push('☐ '+i));out.push('')}
 if(!total)out.push('Everything collected!','');
 out.push('Recipe groceries estimate: '+money(state.total||0)+' (not a checkout quote).');
 out.push('Manually added extras are not included in the estimate.');
 out.push('Check packaging and supermarket availability, especially for allergies and Coeliac needs.');
 return out.join('\n');
}
async function shoppingCopyList(){
 const text=shoppingListText();
 try{
   if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(text);
   else{
     const box=document.createElement('textarea');
     box.value=text;box.setAttribute('readonly','');
     box.style.cssText='position:fixed;left:-9999px;top:0';
     document.body.append(box);box.select();
     if(!document.execCommand('copy'))throw Error('Copy unavailable');
     box.remove();
   }
   showToast('Remaining shopping list copied. Paste it into your notes or online order.');
 }catch(err){showToast('Could not copy automatically. Check browser clipboard permissions.')}
}
async function shoppingShareList(){
 const text=shoppingListText();
 if(typeof navigator.share!=='function'){await shoppingCopyList();return}
 try{await navigator.share({title:'Farefully shopping list',text})}
 catch(err){if(err?.name!=='AbortError')showToast('Unable to share this list. You can copy it instead.')}
}
function shoppingResetChecks(){
 const purchased=Object.keys(state.basket||{}).filter(k=>state.checked[k]);
 const extras=validShoppingExtras().filter(x=>state.checked['extra:'+x.id]);
 if(!purchased.length&&!extras.length)return;
 if(!window.confirm('Mark all shopping items as still needed? This will reset your shopping progress on every device.'))return;
 for(const k of purchased)delete state.checked[k];
 for(const x of extras)delete state.checked['extra:'+x.id];
 render();showToast('Shopping checklist reset');
}
function shoppingSetMode(mode){
 shoppingMode=mode==='online'?'online':'store';
 refreshShoppingAssistant();applyShoppingFilters();
}
function toggle(k){state.checked[k]=!state.checked[k];render()}
// In Budget priority or above the target, surface estimated basket-reducing swaps first.
// Hard dietary rules are filtered before ranking and checked again at selection.
function compareSwapOptions(a,b,preferBudget){
  if(preferBudget){
    const aReduces=a.delta<0,bReduces=b.delta<0;
    if(aReduces!==bReduces)return aReduces?-1:1;
    if(aReduces&&bReduces)return a.delta-b.delta||b.fit-a.fit;
  }
  return b.fit-a.fit||a.delta-b.delta;
}
function openSwap(i,forceBudget=false){
  if(basketReviewLocked()){showToast('Finish or reset your shop before changing meals.');return;}
  const cur=meal(i);if(!cur)return;swapIndex=i;const preferBudget=forceBudget||state.priority==='budget'||state.total>mealBudgetTarget();document.getElementById('swapTitle').textContent='Replace '+cur.n+(preferBudget?' · lower-cost options first':'');
  const opts=allDinners().filter(x=>x.id!==cur.id&&!state.plan.includes(x.id)&&!hardBlocked(x)).map(m=>{
    const old=state.plan[i],before=state.total;state.plan[i]=m.id;calc();const after=state.total;state.plan[i]=old;calc();
    return{m,delta:+(after-before).toFixed(2),after,fit:fitScore(m)+familyMenuBias(m)}
  }).sort((a,b)=>compareSwapOptions(a,b,preferBudget)).slice(0,10);
  document.getElementById('swapList').innerHTML=opts.map(o=>`<div class="swapopt"><img src="${image(o.m)}" data-ff-photo-id="${esc(o.m.id)}" loading="lazy" decoding="async" alt="${esc(o.m.n)}"><div><b>${esc(o.m.n)}</b><div class="small">${esc(o.m.cat)} · ${o.m.t} min · ${esc(o.m.d)}</div>${householdFitBadge(o.m)}${householdFitExplanation(o.m)}${prepBadges(o.m)}${offerBadge(o.m)}<div style="font-weight:800;color:${o.delta<=0?'var(--green)':'#a36f27'};margin-top:5px">${o.delta<0?'Estimated reduction '+money(Math.abs(o.delta)):o.delta>0?'Estimated increase '+money(o.delta):'No estimated basket change'}</div><div class="small">Estimated whole basket: ${money(wholeShopBudgetEstimate(o.after,state.extrasAllowance,state.budget).combined)} including reserve · ${o.after<=mealBudgetTarget()?'within food target':'above food target'} · not a checkout quote</div><button class="soft" style="margin-top:7px" data-ff-action="choose-swap" data-meal-id="${esc(o.m.id)}">Use this meal</button></div></div>`).join('');
  document.getElementById('swap').classList.add('show');focusDialog('swap')
}
function closeSwap(){document.getElementById('swap').classList.remove('show')}function chooseSwap(id){const candidate=allDinners().find(m=>m.id===id);if(!candidate||hardBlocked(candidate)||!Number.isInteger(swapIndex)||swapIndex<0||swapIndex>=state.plan.length||state.plan.includes(id)||basketReviewLocked()){showToast('This meal is no longer available for this plan, or shopping is underway.');return}state.plan[swapIndex]=id;calc();save();closeSwap();render();showToast('Meal swapped')}
function fmtQty(id,q){
  const p=P[id];
  if(!p)return Math.round(q);
  const n=Math.round(q*10)/10;
  return n+' '+p.u;
}

function recipeMethodIntro(m,steps){
  const joined=(steps||[]).join(' ').toLowerCase(),kit=[];
  if(/rice|pasta|spaghetti|noodles|boil|simmer|soup|sauce/.test(joined))kit.push('a saucepan');
  if(/brown|fry|frying|cook the chicken|cook the beef|cook the saus|burger/.test(joined))kit.push('a large frying pan');
  if(/bake|roast|oven/.test(joined))kit.push('an oven tray or baking dish');
  const keys=Object.keys(effectiveIngredients(m?.i||{}));
  const raw=keys.some(k=>['chicken','whole','beef','pork','sausages','gammon','bacon','ham','whitefish','salmon'].includes(k));
  const kitText=kit.length?' Get '+[...new Set(kit)].join(', ').replace(/, ([^,]*)$/,' and $1')+' ready.':'';
  const safety=raw?' If you are handling raw meat or fish, keep it separate from ready-to-eat ingredients and wash hands, boards and utensils afterwards.':'';
  return 'Read the method through once, then measure and prepare the ingredients before you start cooking.'+kitText+safety+' Timings are a guide, so use the visual and doneness cues as well.';
}
function recipeMethodTitle(text,n,total){
  const t=String(text||'').toLowerCase();
  if(/serve|plate|spoon over|fill, fold/.test(t))return'Finish & serve';
  if(/slice|dice|chop|grate|shape|mix the beef|cut the/.test(t))return'Prepare';
  if(/rice|pasta|spaghetti|noodles|couscous|boil the potatoes/.test(t))return'Start the sides';
  if(/simmer|reduce/.test(t))return'Simmer & develop';
  if(/bake|roast|oven|air-fry/.test(t))return'Bake & finish';
  if(/brown|cook|fry|heat/.test(t))return'Cook';
  if(n===total-1)return'Finish & serve';
  return'Step '+(n+1);
}
function recipeMethodGuidance(raw,m){
  const text=adaptMethodText(raw,m),t=text.toLowerCase(),notes=[];
  if(/rice/.test(t)&&/packet instructions/.test(t)){
    notes.push('Start the rice early enough to finish with the main dish. Follow the pack water ratio and timing; once tender, fluff it with a fork, cover and keep warm.');
  }else if(/pasta|spaghetti/.test(t)&&/(cook|boil)/.test(t)){
    notes.push('Use a large pan of boiling water and stir once or twice so it does not stick. Drain when tender but still holding its shape; save a splash of cooking water if the sauce needs loosening.');
  }else if(/noodles/.test(t)&&/(cook|prepare)/.test(t)){
    notes.push('Follow the pack timing closely, then drain as soon as the noodles are tender so they do not become soft while the rest of the dish finishes.');
  }else if(/couscous/.test(t)&&/(prepare|cook)/.test(t)){
    notes.push('Cover while it absorbs the hot liquid, then fluff thoroughly with a fork before serving so the grains separate.');
  }else if(/boil the potatoes|potatoes until tender/.test(t)){
    notes.push('Cut the potatoes into similar-sized pieces so they cook evenly. They are ready when a small knife slides into the centre without resistance.');
  }

  if(/chicken/.test(t)&&/(cook|brown|bake|roast|fry|air-fry)/.test(t)){
    notes.push('Cook chicken until piping hot all the way through with no pink remaining in the thickest piece. If using a food thermometer, 75°C in the centre is a simple safety check.');
  }else if(/sausages|burger|beef mince|brown the beef|brown beef|mince/.test(t)&&/(cook|brown|bake|fry|roast|shape)/.test(t)){
    notes.push('For sausages, burgers and minced-meat dishes, cook right through rather than serving pink. The centre should be piping hot; follow the pack guidance where supplied.');
  }else if(/fish|salmon|whitefish/.test(t)&&/(cook|bake|fry|roast)/.test(t)){
    notes.push('Fish is ready when the centre is opaque and flakes easily with a fork. For breaded or frozen fish, use the pack cooking time and check it is piping hot.');
  }

  if(/simmer/.test(t)&&!notes.some(x=>x.includes('simmer'))){
    notes.push('Once bubbling, lower the heat to a gentle simmer and stir every few minutes. Let the sauce reduce until it lightly coats the ingredients rather than looking watery.');
  }else if(/bake|roast/.test(t)){
    notes.push('Preheat the oven before this stage. Check towards the end of the cooking time: the top should have the colour described and the centre should be piping hot.');
  }else if(/mash/.test(t)){
    notes.push('After draining, let the potatoes steam-dry for a minute before mashing; this helps keep the mash fluffy rather than watery.');
  }else if(/heat the peas|cook the .*vegetables|mixed vegetables/.test(t)){
    notes.push('Cook the vegetables only until tender and piping hot so they keep more colour and texture.');
  }

  if(/serve|plate|spoon over|fill, fold/.test(t)){
    notes.push('Taste the finished dish before serving and adjust the seasoning if appropriate. Serve straight away while everything is hot.');
  }
  return{text,title:recipeMethodTitle(text,0,1),note:[...new Set(notes)].slice(0,2).join(' ')};
}

let viewedRecipeId=null,viewedRecipeProfile=null;
function openRecipe(i){
  if(i<0||i>=state.plan.length)return;
  recipeIndex=i;showRecipe(meal(i),i);
}
function showRecipe(m,planDay=null){
  if(!m)return;
  viewedRecipeId=m.id;viewedRecipeProfile=active;
  const current=document.querySelector('.screen.active');
  recipeReturn=current&&current.id!=='recipe'?current.id:(recipeReturn||'home');
  document.getElementById('recipeHero').style.backgroundImage=photoBackground(m);
  const creditElement=document.getElementById('recipePhotoCredit'),photo=RECIPE_PHOTOS[m.id];
  if(creditElement){
    creditElement.hidden=!photo;
    creditElement.innerHTML=!photo?'':photo.generated?'AI-generated Farefully recipe illustration · '+esc(photo.note||'Presentation may differ.')+' Always follow the actual recipe ingredients and dietary guidance.':'Illustrative photo by <a href="'+esc(photo.source)+'" target="_blank" rel="noopener noreferrer">'+esc(photo.by)+'</a> on '+esc(photo.provider||'Unsplash')+(photo.licenseUrl?' · <a href="'+esc(photo.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(photo.license||'License')+'</a>':'')+' · '+esc(photo.note||'Ingredients and presentation may differ.')+' Always follow the ingredients and dietary guidance in the actual recipe.';
  }
  document.getElementById('recipeTitle').textContent=m.n;
  document.getElementById('recipeDesc').innerHTML=esc(m.d)+(m.custom?'<span class="yourrecipe">YOUR RECIPE</span>':'');
  farefullyRenderRecipeNutrition(m);
  document.getElementById('recipeTime').textContent=m.t+' min';
  document.getElementById('recipePeople').textContent=(state.adults+state.children)+' people';
  document.getElementById('recipeCost').textContent=money(cost(m)/(state.adults+state.children))+' per person';document.getElementById('recipeMatch').textContent=householdFit(m).icon+' '+householdFit(m).label;
  const explanation=document.getElementById('recipeFitDetails');
  if(explanation)explanation.innerHTML=householdFitExplanation(m,true);
  const frozenDinner=planDay!==null&&ffFreezerValidDinners().some(x=>x.day===planDay);
  const doubleBatch=planDay!==null&&ffCookOnceValidLinks().some(x=>x.from===planDay);
  if(doubleBatch)document.getElementById('recipePeople').textContent=(state.adults+state.children)+' people × 2 meals';
  const prep=document.getElementById('recipePrep'),prepHtml=prepDetail(m)+offerBadge(m)+(frozenDinner?'<p><b>From your freezer.</b> This dinner is allocated from saved portions. The original ingredients and method below are reference only; do not buy or cook them again. Defrost safely and reheat only once until steaming hot throughout. If already eaten, no further preparation is needed.</p>':'')+(doubleBatch?'<p><b>Cook two household batches.</b> Ingredient quantities below include both. Follow the original method in two batches if necessary; serve one and refrigerate the other within two hours for tomorrow’s lunch.</p>':'');prep.innerHTML=prepHtml;prep.classList.toggle('show',!!prepHtml);
  const f=pf()*(doubleBatch?2:1);
  const recipeIng=effectiveIngredients(m.i);
  document.getElementById('recipeIngredients').innerHTML=Object.entries(recipeIng).map(([k,q])=>{
    const needed=q*f,have=Math.max(0,state.pantry[k]||0),original=Object.keys(m.i).find(x=>adaptIngredient(x)===k&&x!==k);
    const pantry=have?`<div class="pantrymark">${have>=needed?'✓ Enough in pantry':`Pantry ${esc(fmtQty(k,have))} of ${esc(fmtQty(k,needed))} needed`}</div>`:'';
    return `<div class="ingrow"><div><b>${esc(P[k]?.n||k)}</b>${original?`<span class="adaptbadge">swapped from ${esc(P[original]?.n||original)}</span>`:''}${pantry}</div><div class="qty">${esc(fmtQty(k,needed))}</div></div>`;
  }).join('');
  const steps=(Array.isArray(m.steps)&&m.steps.length?m.steps:METHODS[m.id])||[
    'Prepare the ingredients.',
    'Cook the main ingredients until fully cooked.',
    'Bring everything together and season to taste.',
    'Serve while hot.'
  ];
  const methodRows=steps.map((step,n)=>{
    const detail=m.custom?{text:adaptMethodText(step,m),title:'Step '+(n+1),note:''}:recipeMethodGuidance(step,m);
    detail.title=m.custom?'Step '+(n+1):recipeMethodTitle(detail.text,n,steps.length);
    return `<div class="methodrow"><div class="stepno">${n+1}</div><div class="methodcopy"><b class="methodtitle">${esc(detail.title)}</b><p>${esc(detail.text)}</p>${detail.note?`<div class="methodnote">${esc(detail.note)}</div>`:''}</div></div>`;
  }).join('');
  document.getElementById('recipeMethod').innerHTML=(m.custom?'':`<div class="methodintro"><b>Before you start</b><span>${esc(recipeMethodIntro(m,steps))}</span></div>`)+methodRows;renderRating(m.id);
  go('recipe');
}
function backFromRecipe(){go(recipeReturn||'plan')}

function renderRating(id){const current=state.ratings?.[id]||'';document.querySelectorAll('#ratingButtons button').forEach(b=>b.classList.toggle('on',b.dataset.rating===current));syncPressed()}
function rateRecipe(v){
  const m=viewedRecipeProfile===active?allDinners().find(x=>x.id===viewedRecipeId):null;if(!m)return;state.ratings=state.ratings||{};state.ratings[m.id]=v;save();renderRating(m.id);render();
  document.getElementById('recipeMatch').textContent=householdFit(m).icon+' '+householdFit(m).label;
  const explanation=document.getElementById('recipeFitDetails');
  if(explanation)explanation.innerHTML=householdFitExplanation(m,true);
  showToast(v==='love'?'Great — we’ll favour meals like this':v==='good'?'Saved — this was a good fit':v==='mixed'?'Saved — we’ll dial meals like this down':'Saved — this won’t appear in future plans')
}

function openTrustModal(){const el=document.getElementById('trustModal');if(!el)return;el.classList.add('show');focusDialog('trustModal')}
function closeTrustModal(){document.getElementById('trustModal')?.classList.remove('show')}
function showToast(m){const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}

/*
 * Account-owned Farefully data.
 * Legacy beta localStorage keys above are deliberately left untouched.
 * Cloud records belong to a verified Supabase user and are protected by RLS.
 * Local account-scoped keys are a resilient cache / pending-write outbox.
 */
const CLOUD_URL='https://llhbudvpvqnogbgpvcug.supabase.co';
const CLOUD_PUBLIC_KEY='sb_publishable_8r-gf7lbTGpPyNARUzOVAw_4gSD4I9M';
let CLOUD_CLIENT=null,CLOUD_USER_ID=null,CLOUD_READY=false,CLOUD_SAVING=false,CLOUD_TIMER=null,CLOUD_OUTBOX={},CLOUD_CONFLICT_ID=null;
const CLOUD_REVISIONS=new Map();
let CLOUD_OUTBOX_KEY='';
const CLOUD_SYNCED=new Map();
function cloudStatus(message,problem){
 const el=document.getElementById('cloudSyncStatus');
 if(el){el.textContent=message;el.style.color=problem?'#b91c1c':'#176b55'}
}
function cloudShowGate(message,canRetry){
 const overlay=document.getElementById('cloudAccountGate');
 if(!overlay)return;
 overlay.style.display='flex';
 const label=document.getElementById('cloudGateMessage');
 if(label)label.textContent=message;
 const retry=document.getElementById('cloudRetry');
 if(retry)retry.hidden=!canRetry;
}
function cloudHideGate(){
 const overlay=document.getElementById('cloudAccountGate');
 if(overlay)overlay.style.display='none';
}
function cloudSaveOutbox(){
 try{localStorage.setItem(CLOUD_OUTBOX_KEY,JSON.stringify(CLOUD_OUTBOX))}
 catch(e){cloudStatus('Browser storage is full. Cloud sync may be unreliable.',true)}
}
function cloudQueueProfile(id){
 if(!CLOUD_READY||!CLOUD_USER_ID||!id)return;
 const p=profiles.find(x=>x.id===id);
 if(!p)return;
 let savedState;
 try{savedState=id===active?state:JSON.parse(store.get(sk(id))||'null')}catch(_){savedState=null}
 if(!savedState||typeof savedState!=='object'||Array.isArray(savedState))return;
 const snapshot=JSON.parse(JSON.stringify(savedState));
 const payload={owner_id:CLOUD_USER_ID,source_profile_id:id,name:String(p.name||'Household').slice(0,150),
  profile_data:{profile:JSON.parse(JSON.stringify(p)),state:snapshot}};
 const serial=JSON.stringify(payload);
 if(CLOUD_SYNCED.get(id)===serial && !CLOUD_OUTBOX[id])return;
 const current=CLOUD_OUTBOX[id];
 CLOUD_OUTBOX[id]={operation:'save',payload,
   baseRevision:current?current.baseRevision:(CLOUD_REVISIONS.get(id)??0)};
 cloudSaveOutbox();
 if(CLOUD_CONFLICT_ID===id){
   cloudStatus('A newer cloud copy exists. Choose which changes to keep.',true);
   return;
 }
 cloudStatus('Saving changes…');
 clearTimeout(CLOUD_TIMER);
 CLOUD_TIMER=setTimeout(cloudFlush,700);
}
function cloudQueueDelete(id){
 if(!CLOUD_READY||!id)return;
 const current=CLOUD_OUTBOX[id];
 CLOUD_OUTBOX[id]={operation:'delete',
   baseRevision:current?current.baseRevision:(CLOUD_REVISIONS.get(id)??0)};
 cloudSaveOutbox();
 if(CLOUD_CONFLICT_ID===id)return;
 cloudStatus('Saving changes…');
 clearTimeout(CLOUD_TIMER);
 CLOUD_TIMER=setTimeout(cloudFlush,350);
}
function cloudConflictVisible(visible){
 const el=document.getElementById('cloudConflictActions');
 if(el)el.style.display=visible?'flex':'none';
}
function cloudMarkConflict(id){
 CLOUD_CONFLICT_ID=id;
 cloudStatus('Sync paused: another device has newer changes. Your edits remain on this device.',true);
 cloudConflictVisible(true);
}
async function cloudFlush(){
 if(!CLOUD_READY||CLOUD_SAVING||!CLOUD_CLIENT||CLOUD_CONFLICT_ID)return;
 CLOUD_SAVING=true;
 clearTimeout(CLOUD_TIMER);
 let failed=false;
 try{
   while(CLOUD_READY&&!CLOUD_CONFLICT_ID&&Object.keys(CLOUD_OUTBOX).length){
     const id=Object.keys(CLOUD_OUTBOX)[0];
     const change=CLOUD_OUTBOX[id];
     if(!Number.isSafeInteger(change.baseRevision)||change.baseRevision<0){
       cloudMarkConflict(id);failed=true;break;
     }
     let response;
     if(change.operation==='delete'){
       response=await CLOUD_CLIENT.rpc('delete_household_versioned',{
         p_source_profile_id:id,p_expected_revision:change.baseRevision
       });
     }else if(change.operation==='save'&&change.payload&&change.payload.owner_id===CLOUD_USER_ID){
       response=await CLOUD_CLIENT.rpc('save_household_versioned',{
         p_source_profile_id:id,
         p_name:change.payload.name,
         p_profile_data:change.payload.profile_data,
         p_expected_revision:change.baseRevision
       });
     }else{
       cloudStatus('A pending change needs attention. Please contact support.',true);
       failed=true;break;
     }
     if(response.error)throw response.error;
     const data=response.data||{};
     if(data.status==='conflict'){
       cloudMarkConflict(id);failed=true;break;
     }
     if(!['saved','deleted'].includes(data.status))throw new Error('Cloud rejected a pending household change.');
     const revision=data.status==='saved'?data.revision:0;
     if(data.status==='saved'){
       if(!Number.isSafeInteger(revision)||revision<1)throw new Error('Unexpected cloud revision.');
       CLOUD_REVISIONS.set(id,revision);
     }else{
       CLOUD_REVISIONS.delete(id);
       CLOUD_SYNCED.delete(id);
     }
     if(CLOUD_OUTBOX[id]===change){
       if(data.status==='saved')CLOUD_SYNCED.set(id,JSON.stringify(change.payload));
       delete CLOUD_OUTBOX[id];
     }else if(CLOUD_OUTBOX[id]){
       // The user made another change while this save was in flight.
       // It now builds on the revision that the previous write committed.
       CLOUD_OUTBOX[id].baseRevision=revision;
     }
     cloudSaveOutbox();
   }
 }catch(err){
   failed=true;
   console.warn('Farefully cloud save was deferred',err);
   cloudStatus('Not synced yet. Edits are safe on this device. Retry when online.',true);
 }finally{
   CLOUD_SAVING=false;
   if(!failed)cloudStatus('All changes saved securely');
 }
}
async function cloudResolveConflict(keepLocal){
 const id=CLOUD_CONFLICT_ID,change=id&&CLOUD_OUTBOX[id];
 if(!id||!change||!CLOUD_CLIENT)return;
 cloudConflictVisible(false);
 cloudStatus('Resolving cloud changes…');
 try{
   const {data:rows,error}=await CLOUD_CLIENT.from('households')
      .select('source_profile_id,name,profile_data,revision')
      .eq('owner_id',CLOUD_USER_ID).eq('source_profile_id',id).limit(1);
   if(error)throw error;
   const latest=rows?.[0]||null;
   if(keepLocal){
     const revision=latest?.revision??0;
     if(!Number.isSafeInteger(revision))throw new Error('Invalid cloud revision.');
     CLOUD_REVISIONS.set(id,revision);
     change.baseRevision=revision;
     cloudSaveOutbox();
     CLOUD_CONFLICT_ID=null;
     await cloudFlush();
     return;
   }
   if(!window.confirm('Load the newer cloud version? This will replace the unsaved edits shown on this device. A browser-only backup of these edits will be retained.')) {
     cloudConflictVisible(true);
     cloudStatus('Sync paused until you choose which version to keep.',true);
     return;
   }
   const backupKey='farefully_conflict_backup_'+CLOUD_USER_ID+'_'+id+'_'+Date.now();
   localStorage.setItem(backupKey,JSON.stringify(change));
   delete CLOUD_OUTBOX[id];
   cloudSaveOutbox();
   CLOUD_CONFLICT_ID=null;
   if(latest&&latest.profile_data?.profile&&latest.profile_data?.state){
     const p=latest.profile_data.profile,remoteState=latest.profile_data.state;
     CLOUD_REVISIONS.set(id,latest.revision);
     const payload={owner_id:CLOUD_USER_ID,source_profile_id:id,name:latest.name,
       profile_data:{profile:p,state:remoteState}};
     CLOUD_SYNCED.set(id,JSON.stringify(payload));
     const idx=profiles.findIndex(x=>x.id===id);
     if(idx>=0)profiles[idx]=p;else profiles.push(p);
     store.set(PK,JSON.stringify(profiles));
     store.set(sk(id),JSON.stringify(remoteState));
     if(id===active){state=JSON.parse(JSON.stringify(remoteState));normalizeState()}
   }else{
     CLOUD_REVISIONS.delete(id);
     CLOUD_SYNCED.delete(id);
     profiles=profiles.filter(x=>x.id!==id);
     store.set(PK,JSON.stringify(profiles));
     store.del(sk(id));
     if(active===id){
       active=profiles[0]?.id||null;
       if(active){store.set(AK,active);load()}
       else{store.del(AK);state=def();document.getElementById('welcome')?.classList.add('show')}
     }
   }
   cloudConflictVisible(false);
   render();
   cloudStatus('Loaded the latest cloud copy. A backup of your unsent edits remains in this browser.');
   if(Object.keys(CLOUD_OUTBOX).length)cloudFlush();
 }catch(err){
   console.warn('Could not resolve cloud conflict',err);
   cloudMarkConflict(id);
 }
}

// Access decisions are returned by Supabase from verified membership state, not localStorage.
// If this lookup is temporarily unavailable, seven-day planning works but paid functions stay locked.
let FAREFULLY_FEATURES={plus:false,may_generate_14_day:false,paid_plan_limits_live:true,available:false};
function farefullyMayPlanFortnight(){return FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.may_generate_14_day===true;}
async function cloudRefreshFeatureAccess(){
  try{
    const {data,error}=await CLOUD_CLIENT.rpc('farefully_feature_access');
    if(error||!data||typeof data!=='object')throw(error||Error('Membership check unavailable'));
    FAREFULLY_FEATURES={
      plus:data.plus===true,
      may_generate_14_day:data.may_generate_14_day===true,
      paid_plan_limits_live:data.paid_plan_limits_live===true,
      available:true
    };
  }catch(err){
    FAREFULLY_FEATURES={plus:false,may_generate_14_day:false,paid_plan_limits_live:true,available:false};
    console.warn('Farefully Plus eligibility check unavailable. Premium features remain locked.',err);
  }
  farefullyUpdatePaidControls();
}
function farefullyUpdatePaidControls(){
  ffRenderPlusReceiptInsights();
  const panel=document.getElementById('plusBasketPanel');
  const note=document.getElementById('plusBasketUpsell');
  if(panel){
    const isPlus=FAREFULLY_FEATURES.plus;
    panel.querySelectorAll('button').forEach(b=>b.disabled=!isPlus);
    const label=panel.querySelector('.plusbasket-tag');
    if(label)label.textContent=isPlus?'★ FAREFULLY PLUS · ACTIVE':'★ FAREFULLY PLUS';
    if(note)note.hidden=isPlus;
  }
}

async function cloudRefreshPlusBadge(){
  const badge=document.getElementById('farefullyPlusBadge');
  if(!badge||!CLOUD_CLIENT)return;
  try{
    const {data,error}=await CLOUD_CLIENT.rpc('get_farefully_plus_status');
    if(error)throw error;
    badge.hidden=!data?.active;
    if(data?.active){
      badge.textContent=data.gift_lifetime?'★ Plus · Lifetime':'★ Farefully Plus';
    }
  }catch(err){
    badge.hidden=true;
    console.warn('Farefully membership status pending',err);
  }
}
// Account-scoped reset marker. When an administrator purges a household,
// clear only this account's cached profile/drafts across every signed-in device.
// Keep Supabase login tokens, memberships, and unrelated legacy beta data.
async function cloudApplyResetMarker(prefix){
 const {data,error}=await CLOUD_CLIENT.from('household_reset_epochs')
   .select('reset_token').eq('owner_id',CLOUD_USER_ID).maybeSingle();
 if(error)throw error;
 const token=typeof data?.reset_token==='string'?data.reset_token:'';
 if(!token)return false;
 const seenKey=prefix+'last_reset_token';
 if(store.get(seenKey)===token)return false;
 try{
   const keys=[];
   for(let i=0;i<localStorage.length;i++){
     const key=localStorage.key(i);
     if(key&&(key.startsWith(prefix)||key.startsWith('farefully_conflict_backup_'+CLOUD_USER_ID+'_')))keys.push(key);
   }
   for(const key of keys)localStorage.removeItem(key);
 }catch(err){
   // Even if storage enumeration is restricted, explicitly clear current
   // profile and outbox keys so old changes do not resurface.
   let known=[];
   try{known=JSON.parse(store.get(PK)||'[]')}catch(_){}
   if(Array.isArray(known))known.forEach(p=>{if(p?.id)store.del(sk(p.id))});
   store.del(PK);store.del(AK);store.del(CLOUD_OUTBOX_KEY);
 }
 CLOUD_OUTBOX={};
 CLOUD_REVISIONS.clear();
 CLOUD_SYNCED.clear();
 store.set(seenKey,token);
 cloudStatus('Household reset recognised. Create a fresh household.');
 return true;
}
async function cloudStart(){
 cloudShowGate('Connecting to your Farefully account…',false);
 if(!window.supabase?.createClient){
   cloudShowGate('Secure account sign-in is temporarily unavailable. Please try again.',true);
   return false;
 }
 try{
   CLOUD_CLIENT=window.supabase.createClient(CLOUD_URL,CLOUD_PUBLIC_KEY,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
   const result=await CLOUD_CLIENT.auth.getUser();
   if(result.error||!result.data?.user){
     cloudShowGate('Create an account or sign in to use your cloud-saved meal planner.',true);
     document.getElementById('cloudGateLogin').style.display='inline-flex';
     return false;
   }
   CLOUD_USER_ID=result.data.user.id;
   const prefix='farefully_cloud_'+CLOUD_USER_ID+'_';
   PK=prefix+'profiles';AK=prefix+'active';CLOUD_STATE_PREFIX=prefix+'state_';CLOUD_OUTBOX_KEY=prefix+'pending';
   await cloudApplyResetMarker(prefix);
   try{
     const pending=JSON.parse(store.get(CLOUD_OUTBOX_KEY)||'{}');
     CLOUD_OUTBOX=(pending&&typeof pending==='object'&&!Array.isArray(pending))?pending:{};
   }catch(_){CLOUD_OUTBOX={}}
   const {data:rows,error}=await CLOUD_CLIENT.from('households')
     .select('source_profile_id,name,profile_data,revision')
     .eq('owner_id',CLOUD_USER_ID)
     .order('created_at',{ascending:true}).limit(200);
   if(error)throw error;
   if(rows.length===200)throw new Error('Too many household profiles for an automatic sync. Please contact support.');
   const remote=new Map();
   for(const row of rows){
     const p=row.profile_data?.profile,ps=row.profile_data?.state;
     if(!p||typeof p.id!=='string'||p.id!==row.source_profile_id||!ps||typeof ps!=='object'||Array.isArray(ps))continue;
     const payload={owner_id:CLOUD_USER_ID,source_profile_id:p.id,name:row.name,profile_data:{profile:p,state:ps}};
     remote.set(p.id,payload);
     CLOUD_SYNCED.set(p.id,JSON.stringify(payload));
     CLOUD_REVISIONS.set(p.id,row.revision);
   }
   // Pending changes are account-specific. Never throw away an unsent edit.
   for(const [id,change] of Object.entries(CLOUD_OUTBOX)){
     if(change?.operation==='delete')remote.delete(id);
     else if(change?.operation==='save'&&change.payload?.owner_id===CLOUD_USER_ID
       &&change.payload?.profile_data?.profile?.id===id){
       remote.set(id,change.payload);
     }
   }
   const profileList=[];
   for(const payload of remote.values()){
     const p=payload.profile_data.profile;
     profileList.push(p);
     store.set(sk(p.id),JSON.stringify(payload.profile_data.state));
   }
   store.set(PK,JSON.stringify(profileList));
   const lastActive=store.get(AK);
   const nextActive=profileList.some(x=>x.id===lastActive)?lastActive:(profileList[0]?.id||null);
   if(nextActive)store.set(AK,nextActive);
   else store.del(AK);
   CLOUD_READY=true;
   await cloudRefreshFeatureAccess();
   cloudStatus(Object.keys(CLOUD_OUTBOX).length?'Restoring pending changes…':'Cloud connected');
   cloudHideGate();
   cloudRefreshPlusBadge();
   CLOUD_CLIENT.auth.onAuthStateChange(event=>{
     if(event==='SIGNED_OUT'){
       CLOUD_READY=false;
       cloudShowGate('Your session ended. Please sign in again.',false);
       const login=document.getElementById('cloudGateLogin');
       if(login)login.style.display='inline-flex';
     }
   });
   if(Object.keys(CLOUD_OUTBOX).length)cloudFlush();
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')cloudFlush()});
   window.addEventListener('online',()=>{if(Object.keys(CLOUD_OUTBOX).length)cloudFlush()});
   return true;
 }catch(err){
   console.error('Farefully cloud connection failed',err);
   cloudShowGate('We could not load your cloud household. Your existing data has not been deleted. Please try again.',true);
   cloudStatus('Cloud unavailable',true);
   return false;
 }
}

const nutritionPicker=document.getElementById('plusNutritionDay');
if(nutritionPicker)nutritionPicker.addEventListener('change',()=>{nutritionSelectedDay=Number(nutritionPicker.value)||0;farefullyRenderDailyNutrition()});
const nutritionPreferenceToggle=document.getElementById('plusNutritionOptIn');
if(nutritionPreferenceToggle)nutritionPreferenceToggle.addEventListener('change',()=>{
  const permitted=FAREFULLY_FEATURES.available&&FAREFULLY_FEATURES.plus===true;
  nutritionOptedIn=permitted&&nutritionPreferenceToggle.checked;
  if(!nutritionOptedIn){
    nutritionAdultDailyReference=null;
    const input=document.getElementById('plusNutritionAdultReference');
    if(input)input.value='';
  }
  farefullyRenderDailyNutrition();
});
const nutritionReferenceInput=document.getElementById('plusNutritionAdultReference');
if(nutritionReferenceInput)nutritionReferenceInput.addEventListener('input',()=>farefullyRenderDailyNutrition());
const nutritionIdeas=document.getElementById('plusNutritionIdeas');
if(nutritionIdeas)nutritionIdeas.addEventListener('click',e=>{
  const target=e.target.closest('button[data-nutrition-swap]');
  if(target)farefullyChooseNutritionSuggestion(target.dataset.nutritionSwap);
});

const cloudRetryButton=document.getElementById('cloudRetry');
if(cloudRetryButton)cloudRetryButton.addEventListener('click',()=>window.location.reload());
const cloudKeepLocal=document.getElementById('cloudKeepLocal');
if(cloudKeepLocal)cloudKeepLocal.addEventListener('click',()=>cloudResolveConflict(true));
const cloudUseLatest=document.getElementById('cloudUseLatest');
if(cloudUseLatest)cloudUseLatest.addEventListener('click',()=>cloudResolveConflict(false));

async function bootstrapFarefully(){
  const connected=await cloudStart();
  if(!connected)return;
  let loaded=false;
  try{loadCachedOfferData()}catch(e){console.warn('Farefully cached offer data skipped',e)}
  try{loaded=load()}catch(e){console.error('Farefully profile load failed',e);state=def();loaded=false}
  if(!state)state=def();
  try{applyAccessibility()}catch(e){console.warn('Farefully accessibility setup skipped',e)}
  try{if(loaded&&state.setupComplete&&state.tasteComplete&&state.dietComplete&&!state.plan.length)build();render()}catch(e){console.error('Farefully initial render failed',e)}
  if(!loaded){document.getElementById('welcome')?.classList.add('show')}
  else if(!state.setupComplete||!state.tasteComplete||!state.dietComplete){try{openSetup()}catch(e){console.error('Farefully setup open failed',e)}}
  setTimeout(()=>{Promise.allSettled([refreshWeeklyOfferFile(false),refreshLivePrices(false)]).then(()=>{try{OFFER_CACHE.key='';render()}catch(e){console.warn('Farefully post-offer refresh skipped',e)}})},150)
}



// CSP-safe handlers for elements created dynamically with innerHTML.
document.addEventListener('click',function(event){
  const el=event.target.closest('[data-ff-action]');
  if(!el)return;
  const action=el.dataset.ffAction;
  if(action==='open-recipe')openRecipe(Number(el.dataset.index));
  else if(action==='scroll-day')document.getElementById('m'+el.dataset.index)?.scrollIntoView();
  else if(action==='open-swap')openSwap(Number(el.dataset.index));
  else if(action==='toggle-basket')toggle(el.dataset.key);
  else if(action==='toggle-shopping-extra')shoppingToggleExtra(el.dataset.id);
  else if(action==='remove-shopping-extra')shoppingRemoveExtra(el.dataset.id);
  else if(action==='plus-aisle-up')plusShopMoveAisle(el.dataset.aisle,-1);
  else if(action==='plus-aisle-down')plusShopMoveAisle(el.dataset.aisle,1);
  else if(action==='finish-profile'){closeProfiles();openSetup()}
  else if(action==='reset-profile')resetProfile(el.dataset.profileId);
  else if(action==='switch-profile')switchProfile(el.dataset.profileId);
  else if(action==='delete-profile')deleteProfile(el.dataset.profileId);
  else if(action==='pantry-category')setPantryCategory(el.dataset.category);
  else if(action==='quick-pantry')quickPantry(el.dataset.key);
  else if(action==='remove-pantry')removePantry(el.dataset.key);
  else if(action==='choose-swap')chooseSwap(el.dataset.mealId);
  else if(action==='edit-custom-recipe')editCustomRecipe(el.dataset.id);
  else if(action==='delete-custom-recipe')deleteCustomRecipe(el.dataset.id);
  else if(action==='remove-custom-ingredient')removeCustomIngredient(el.dataset.id);
  else if(action==='open-cupboard-recipe')openCupboardRecipe(el.dataset.mealId);
  else if(action==='start-actual-trolley')startActualTrolley();
  else if(action==='save-actual-line')saveActualLine();
  else if(action==='remove-actual-line')removeActualLine(el.dataset.key);
  else if(action==='finish-actual-trolley')finishActualTrolley();
  else if(action==='discard-actual-trolley')discardActualTrolley();
  else if(action==='preview-payday')previewPayday();
  else if(action==='apply-payday')applyPaydayPreview();
  else if(action==='restore-regular-plan')restoreRegularPlan();
  else if(action==='preview-budget-rescue')previewBudgetRescue();
  else if(action==='apply-budget-rescue')applyBudgetRescue();
  else if(action==='recover-missing-plan')rebuildPlan();
  else if(action==='reload-saved-plan')window.location.reload();
  else if(action==='open-household-setup')openSetup();
  else if(action==='rebuild-offers')rebuildAroundOffers();
  else if(action==='refresh-offers')refreshOfferData(true);
  else if(action==='open-trust')openTrustModal();
  else if(action==='close-trust')closeTrustModal();
});

// Image failures must not leave a broken tile when an external photo is unavailable.
document.addEventListener('error',event=>{
  const el=event.target;
  if(el?.tagName!=='IMG'||!el.dataset?.ffPhotoId||el.dataset.ffPhotoFallback==='1')return;
  const dish=allDinners().find(m=>m.id===el.dataset.ffPhotoId);
  if(!dish)return;
  el.dataset.ffPhotoFallback='1';
  el.src=generic(dish);
},true);

// Shopping companion event handlers. Search / display filters are device-local;
// quantities and collected checks live inside the cloud-synced household.
{const el=document.getElementById('cupboardMealLimit');if(el)el.addEventListener('input',renderCupboardMeals)}
for(const id of ['paydayDays','paydayCash','paydayReserve']){const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{paydayPreview=null;renderPayday()})}
{const el=document.getElementById('wholeShopBudgetForm');if(el)el.addEventListener('submit',e=>{e.preventDefault();saveExtrasAllowance()})}
{const el=document.getElementById('shoppingExtraForm');if(el)el.addEventListener('submit',e=>{e.preventDefault();shoppingAddExtra()})}
{const el=document.getElementById('shopModeStore');if(el)el.addEventListener('click',()=>shoppingSetMode('store'))}
{const el=document.getElementById('shopModeOnline');if(el)el.addEventListener('click',()=>shoppingSetMode('online'))}
{const el=document.getElementById('shopRemainingOnly');if(el)el.addEventListener('change',()=>{shoppingRemainingOnly=el.checked;applyShoppingFilters()})}
{const el=document.getElementById('shopSearch');if(el)el.addEventListener('input',()=>{shoppingQuery=el.value;applyShoppingFilters()})}
{const el=document.getElementById('shopOnlineRetailer');if(el)el.addEventListener('change',()=>{if(SHOP_ONLINE_STORES[el.value]){shoppingOnlineRetailer=el.value;refreshShoppingAssistant()}})}
{const el=document.getElementById('shopCopyOnline');if(el)el.addEventListener('click',shoppingCopyList)}
{const el=document.getElementById('shopShareStore');if(el)el.addEventListener('click',shoppingShareList)}
{const el=document.getElementById('shopShareOnline');if(el)el.addEventListener('click',shoppingShareList)}
{const el=document.getElementById('shopResetChecks');if(el)el.addEventListener('click',shoppingResetChecks)}
{const el=document.getElementById('plusBasketReviewButton');if(el)el.addEventListener('click',shoppingReviewPacks)}
{const el=document.getElementById('plusSplitButton');if(el)el.addEventListener('click',plusShopSplitFortnight)}
{const el=document.getElementById('plusSpendSaveButton');if(el)el.addEventListener('click',plusShopSaveSpend)}
{const el=document.getElementById('plusAisleOpenButton');if(el)el.addEventListener('click',plusShopOpenAisles)}
document.addEventListener('keydown',e=>{
  const row=e.target?.closest?.('.shoprow[role="checkbox"]');
  if(row&&e.target===row&&(e.key==='Enter'||e.key===' ')){
    e.preventDefault();row.click();
  }
});

// v1.12.2 Wix CSP-safe event bindings
// v1.13 custom recipe event bindings
{const el=document.getElementById("freshPlanBtn");if(el)el.addEventListener("click",rebuildPlan);}
{const el=document.getElementById("customRecipesPlanBtn");if(el)el.addEventListener("click",openCustomRecipes);}
{const el=document.getElementById("customRecipesHouseholdBtn");if(el)el.addEventListener("click",openCustomRecipes);}
{const el=document.getElementById("customRecipeAddBtn");if(el)el.addEventListener("click",()=>openCustomRecipeEditor());}
{const el=document.getElementById("customRecipeRebuildBtn");if(el)el.addEventListener("click",rebuildWithCustomRecipes);}
{const el=document.getElementById("customRecipesCloseBtn");if(el)el.addEventListener("click",closeCustomRecipes);}
{const el=document.getElementById("customRecipeCancelBtn");if(el)el.addEventListener("click",closeCustomRecipeEditor);}
{const el=document.getElementById("customRecipeSaveBtn");if(el)el.addEventListener("click",saveCustomRecipe);}
{const el=document.getElementById("customIngSelect");if(el)el.addEventListener("change",updateCustomIngredientUnit);}
{const el=document.getElementById("customIngAddBtn");if(el)el.addEventListener("click",addCustomIngredient);}
{const el=document.getElementById("customRecipeFreeze");if(el)el.addEventListener("change",()=>{if(el.checked)document.getElementById("customRecipeBatch").checked=true});}
{const el=document.getElementById("ff_wheat_free");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_halal");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
document.querySelectorAll('.tastebtn[data-group="ingredient"]').forEach(el=>el.addEventListener("click",function(){cyclePref(this)}));
document.documentElement.dataset.farefullyJs="ready";
{const el=document.getElementById("profileBtn");if(el)el.addEventListener("click",function(event){openProfiles()});}
{const el=document.getElementById("ff_evt_1");if(el)el.addEventListener("click",function(event){openSetup()});}
{const el=document.getElementById("heroAction");if(el)el.addEventListener("click",function(event){openRecipe(0)});}
{const el=document.getElementById("ff_evt_2");if(el)el.addEventListener("click",function(event){refreshOfferData(true)});}
{const el=document.getElementById("pantrySearch");if(el)el.addEventListener("input",function(event){renderPantryPicker()});}
{const el=document.getElementById("pantryIng");if(el)el.addEventListener("change",function(event){updatePantryUnit()});}
{const el=document.getElementById("ff_evt_3");if(el)el.addEventListener("click",function(event){addPantry()});}
{const el=document.getElementById("ff_evt_4");if(el)el.addEventListener("click",function(event){openSetup()});}
{const el=document.getElementById("ff_evt_5");if(el)el.addEventListener("click",function(event){backFromRecipe()});}
{const el=document.getElementById("ff_evt_6");if(el)el.addEventListener("click",function(event){rateRecipe('love')});}
{const el=document.getElementById("ff_evt_7");if(el)el.addEventListener("click",function(event){rateRecipe('good')});}
{const el=document.getElementById("ff_evt_8");if(el)el.addEventListener("click",function(event){rateRecipe('mixed')});}
{const el=document.getElementById("ff_evt_9");if(el)el.addEventListener("click",function(event){rateRecipe('never')});}
{const el=document.getElementById("ff_evt_10");if(el)el.addEventListener("click",function(event){backFromRecipe()});}
{const el=document.getElementById("ff_evt_11");if(el)el.addEventListener("click",function(event){setupNext(2)});}
{const el=document.getElementById("ff_evt_12");if(el)el.addEventListener("click",function(event){setupNext(1)});}
{const el=document.getElementById("ff_evt_13");if(el)el.addEventListener("click",function(event){setupNext(3)});}
{const el=document.getElementById("ff_evt_14");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_15");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_lamb");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_16");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_17");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_18");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_19");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_20");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_21");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_22");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_23");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_24");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_25");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_26");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_27");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_28");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_29");if(el)el.addEventListener("click",function(event){cyclePref(this)});}{const el=document.getElementById("ff_evt_30");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_31");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_32");if(el)el.addEventListener("click",function(event){cyclePref(this)});}
{const el=document.getElementById("ff_evt_33");if(el)el.addEventListener("click",function(event){setupNext(2)});}
{const el=document.getElementById("ff_evt_34");if(el)el.addEventListener("click",function(event){setupNext(4)});}
{const el=document.getElementById("ff_evt_35");if(el)el.addEventListener("click",function(event){choosePriority('budget')});}
{const el=document.getElementById("ff_evt_36");if(el)el.addEventListener("click",function(event){choosePriority('family')});}
{const el=document.getElementById("ff_evt_37");if(el)el.addEventListener("click",function(event){choosePriority('quick')});}
{const el=document.getElementById("ff_evt_38");if(el)el.addEventListener("click",function(event){choosePriority('variety')});}
{const el=document.getElementById("ff_evt_39");if(el)el.addEventListener("click",function(event){choosePriority('balance')});}
{const el=document.getElementById("ff_evt_40");if(el)el.addEventListener("click",function(event){setupNext(3)});}
{const el=document.getElementById("ff_evt_41");if(el)el.addEventListener("click",function(event){setupNext(5)});}
{const el=document.getElementById("ff_evt_42");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_evt_43");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_evt_44");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_evt_45");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_evt_46");if(el)el.addEventListener("click",function(event){toggleAvoidGroup(this)});}
{const el=document.getElementById("ff_evt_47");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_48");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_49");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_50");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_51");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_52");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_53");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_54");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_55");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_56");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_57");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_58");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_59");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_60");if(el)el.addEventListener("click",function(event){toggleAllergen(this)});}
{const el=document.getElementById("ff_evt_61");if(el)el.addEventListener("click",function(event){setupNext(4)});}
{const el=document.getElementById("ff_evt_62");if(el)el.addEventListener("click",function(event){setupNext(6)});}
{const el=document.getElementById("ff_evt_63");if(el)el.addEventListener("click",function(event){setupNext(5)});}
{const el=document.getElementById("ff_evt_64");if(el)el.addEventListener("click",function(event){saveSetup()});}
{const el=document.getElementById("ff_evt_65");if(el)el.addEventListener("click",function(event){closeSetup()});}
{const el=document.getElementById("ff_evt_66");if(el)el.addEventListener("click",function(event){createProfile()});}
{const el=document.getElementById("ff_evt_67");if(el)el.addEventListener("click",function(event){closeProfiles()});}
{const el=document.getElementById("ff_evt_68");if(el)el.addEventListener("click",function(event){closeSwap()});}
{const el=document.getElementById("ff_evt_69");if(el)el.addEventListener("click",function(event){freshProfile()});}
{const el=document.getElementById("ff_evt_70");if(el)el.addEventListener("click",function(event){seeMyPlan()});}

bootstrapFarefully();