// Homepage-specific content. Existing catalogue records and routes remain unchanged.
export const heroMedia: { image: string; video?: string } = { image: 'production' };
// Add a local, approved video URL here to replace the photograph. The photo stays as its poster.
export const featuredDirections = [
  { title: 'Комплексное оформление торговых пространств', description: 'Фасад, интерьер, навигация и торговые конструкции — в едином образе вашего бренда.', image: 'retail', to: '/solutions/retail', label: 'Ритейл и торговые сети' },
  { title: 'От стройплощадки до офиса продаж', description: 'Комплексное оформление строительных объектов: периметр, входные группы, клиентские пространства.', image: 'fences', to: '/solutions/developers', label: 'Девелоперы и застройщики' },
  { title: 'Уникальные и нестандартные проекты', description: 'Индивидуальные конструкции, арт-объекты и пространственные решения по вашей концепции.', image: 'custom', to: '/products/custom', label: 'Индивидуальное производство' },
];
export const productionDirections = [
  {id:'cutting', label:'Резка материалов', title:'Точная форма начинается с раскроя', image:'production', description:'Подбираем способ обработки под материал, контур и назначение детали. От готового чертежа или эскиза — к заготовкам для вашего проекта.', operations:['Лазерная резка','Фрезерная резка','Планшетная плоттерная резка'], note:'Направления резки представлены на i-cut.pro. Параметры заказа уточняются по макету.', link:true},
  {id:'printing', label:'Печать', title:'Графика становится частью объекта', image:'printing', description:'Рекламная графика связывает отдельные изделия в цельный образ. Обсуждаем носитель, цвет, условия размещения и сочетание с конструкцией.', operations:['Печать рекламных материалов','Печать на различных поверхностях','Изготовление графических элементов оформления'], note:'Предварительное направление из брифа. Способы печати и доступные материалы требуют подтверждения по задаче.', link:false},
  {id:'assembly', label:'Обработка и сборка', title:'Из деталей — в готовую конструкцию', image:'assembly', description:'На этом этапе важны соединения, поверхности и точность сборки. Продумываем, как изделие будет выглядеть, перевозиться и работать на объекте.', operations:['Гибка и формовка материалов','Обработка деталей','Сборка рекламных конструкций','Подготовка готовых изделий'], note:'Предварительный перечень операций. Технология и возможность изготовления согласовываются по техническому заданию.', link:false},
];
export const principles = [
  {title:'Сначала — ваша задача', text:'Уточняем, где и как будет работать изделие, кому оно адресовано и какой результат важен. Начать можно с идеи, эскиза или готового технического задания.'},
  {title:'Решение под конкретный проект', text:'Соединяем дизайн, конструкцию и материалы. Сложные детали обсуждаем на этапе проектирования, чтобы сохранить характер идеи в готовом изделии.'},
  {title:'От одного объекта до серии', text:'Учитываем формат заказа: индивидуальная конструкция, пилотная партия или повторный тираж. Продумываем сборку, комплектацию и дальнейшее использование.'},
  {title:'Внимание к каждой детали', text:'Согласуем образцы, внешний вид и требования к результату до изготовления. Рассматриваем производство, доставку и монтаж как части одной задачи.'},
];
// Contacts intentionally left blank at the user's request; i-cut contacts must not be copied here.
export const productionContacts: {phone:string|null;phoneHref:string|null;email:string|null;telegram:string|null;address:string|null;hours:string|null;map:string|null;route:string|null;embed:string|null} = {
 phone:null, phoneHref:null, email:null, telegram:null, address:null, hours:null, map:null, route:null, embed:null,
};
