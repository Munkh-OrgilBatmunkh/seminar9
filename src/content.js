// ✏️ ЭНД БҮХ ТЕКСТЭЭ ӨӨРИЙН ҮГЭЭР ӨӨРЧИЛНӨ. Кодын бусад хэсгийг оролгүй болно.

export const profile = {
  name: 'Мөнх-Оргил',
  eyebrow: 'Миний SWE334-ийн аялал',
  title1: 'Бага зэрэг код.',
  title2: 'Маш их өсөлт.',
  intro:
    'Энэ бол миний вэб хөгжүүлэлтийн аялал: сурсан зүйлс, таарсан алдаанууд, замын жижиг ялалтууд.',
  course: 'SWE334 · Интернэт програмчлал',
  quote: 'нэг мөр, нэг сургамж, нэг аяга кофе.',
  strip: [
    'Хийж сурсан',
    '6 шат өсөлт',
    'Кофегоор тэжээгдсэн',
    'Зүрх сэтгэлээсээ',
  ],
}

export const chapters = [
  {
    no: '05',
    topic: 'API',
    icon: '🏠',
    title: 'API ба өгөгдөл',
    text: 'API-ийн үндсэн үйлдлүүд нь HTTP методуудтай шууд холбогддог: GET нь өгөгдлийг татаж авдаг, POST нь хүсэлтийн бие хэсэгт JSON өгөгдөл илгээж шинэ бичлэг үүсгэдэг, DELETE нь тодорхой ID-гаар тухайн өгөгдлийг устгадаг, харин search нь URLSearchParams ашиглан GET хаяг дээр хайлтын нөхцөл залгаж өгөгдлийг шүүдэг.',
    tip: 'Тусгай тэмдэгт болон хоосон зай URL хаягийг эвдэхээс сэргийлж хайлтын утгыг энгийн тэмдэгт мөрөөр залгахын оронд URLSearchParams ашиглан кодчилж байгаарай.',
    code: `  async function loadProducts(){
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadProducts();
    
  }, []);`,
  },
  {
    no: '06',
    topic: 'SQL',
    icon: '⚡',
    title: 'Өгөгдлийн сан ба SQL',
    text: 'SQL-ийн эдгээр түлхүүр үгс нь өгөгдлийн сангаас мэдээлэл шүүх, нэгтгэх, тооцоолох болон шинээр нэмэхэд ашиглагддаг: SELECT болон INSERT нь тус тус багана сонгож унших, шинэ мөр нэмэх үүрэгтэй бол WHERE нь нөхцөлөөр шүүж, ORDER BY эрэмбэлж, LIMIT буцаах мөрийн тоог хязгаарладаг. Харин GROUP BY нь өгөгдлийг ижил утгаар нь бүлэглэж COUNT, AVG зэрэг агрегат функцтэй хослон нэгтгэсэн үзүүлэлт гаргадаг бол JOIN нь хоёр ба түүнээс олон хүснэгтийг хоорондын холбоосоор нь нэгтгэн харуулдаг.',
    tip: 'Бүлэглэсэн өгөгдөл дээр нөхцөл тавихдаа эхлээд WHERE-ээр түүхий мөрүүдийг шүүж, дараа нь GROUP BY-аар бүлэглээд, бүлэглэсэн үр дүнг шүүх бол HAVING ашиглаарай.',
    code: `
window.QUERIES = {
  all: {
    title: "Бүх бараа",
    sql: 
    SELECT name, price
    FROM products;
    ,
  },

  expensive: {
    title: "50,000-аас үнэтэй бараа",
    sql: 
    select name, price
    from products
    where price > 50000;
    ,
  },
};
`,
  },
  {
    no: '07',
    topic: 'Сервер',
    icon: '🧩',
    title: 'Сервер тал',
    text: 'вэб аппликэйшн болон API-ийн хүсэлтийг чиглүүлэх, өгөгдөл өөрчлөх, хариу буцаахад ашиглагддаг: routing нь URL замд тохирох хандлага эсвэл компонентийг чиглүүлж, POST шинэ өгөгдөл үүсгэн, PUT байгаа өгөгдлийг шинэчилж, DELETE нөөцийг устгадаг бол 404 нь хүссэн зам эсвэл өгөгдөл олдоогүйг илтгэх HTTP статусын код.',
    tip: 'Хэрэв зөвхөн зарим талбарыг хэсэгчлэн өөрчлөх бол бүх талбарыг дахин илгээдэг PUT-ийн оронд PATCH ашиглах нь илүү оновчтой бөгөөд бүх тохироогүй замд зориулсан catch-all route тавьж ээлтэй 404 хуудас буцаах',
    code: `
async function handleRequest(request) {
  const path = new URL(request.url).pathname;

  if (path === "/api/products" && request.method === "GET"){
    return json(db.products);
  }
  
  return json({ error: "Хаяг олдсонгүй" }, 404);
}`,
  },
  {
    no: '08',
    topic: 'Нэвтрэлт',
    icon: '🌐',
    title: 'Нэвтрэлт ба аюулгүй байдал',
    text: '/api/register POST хүсэлтийг хүлээн авч шинэ хэрэглэгч бүртгэх сервер талын логикийг харуулж байна: эхлээд имэйл болон 8-аас урт нууц үгийн шалгалт (400) хийж, имэйл давхцаж байгаа эсэхийг (409) нягталсны дараа randomSalt() ба hashPassword() ашиглан нууц үгийг хэшлэж db.users-д хадгалаад 201 төлөвтэй JSON хариу буцаадаг бөгөөд өөр зам орж ирвэл json туслах функцээр 404 алдаа буцаадаг.',
    tip: 'Хэрэглэгчийн имэйлийг харьцуулах болон хадгалахдаа том жижиг үсэг, хоосон зайнаас болж давхар бүртгэл үүсэхээс сэргийлж input.email.trim().toLowerCase() болгож цэгцэлж байгаарай.',
    code: `async function handleRequest(request) {
  const path = new URL(request.url).pathname;
  if(path === "/api/register" && request.method === "POST"){
    const input = await request.json();
  

  if(!input.email || !input.password || input.password.length<8){
    return json({error: "Имэйл болон 8-аас урт нууц үг шаардлагатай"}, 400)
    
  }

  if(db.users.some((user) => user.email === input.email)){
    return json({error: "Энэ имэйл бүртгэлтэй байна"}, 409);
  }

  const salt = randomSalt();
  const user = {
    id: db.users.length + 1,
    name: input.name,
    email: input.email,
    salt: salt,
    hash: await hashPassword(input.password, salt),
  };
  db.users.push(user);

    return json({id: user.id, name: user.name, email: user.email}, 201)
    
  
}

  return json({ error: "Хаяг олдсонгүй: " + path }, 404);
}`,
  },
  {
    no: '10',
    topic: 'Тест',
    icon: '♿',
    title: 'Тест ба чанар',
    text: 'N+1 хүсэлтийн асуудал нь 1 үндсэн жагсаалт татаж аваад, доторх зүйл бүрийн нэмэлт мэдээлэлд тусад нь N удаа дараалсан хүсэлт явуулахыг хэлэх ба систем удаашрах шалтгаан болдог бол test болон quality нь функц, API болон хэрэглэгчийн урсгал хүлээгдсэн ёсоор ажиллаж байгааг автомат болон гар шалгалтаар баталгаажуулж, алдаа багатай, тогтвортой, уншигдахуйц код хадгалах цогц арга юм.',
    tip: 'Жагсаалтын зүйл бүрд fetch эсвэл SQL хүсэлт давталтаар явуулахын оронд ID-уудыг нэг багц болгон нэг хүсэлтээр татаж, чухал зам болон алдааны тохиолдлуудад тест бичиж заншаарай.',
    code: `function tests() {
            it("Хоосон сагсны нийт дүн 0 байна", () => {
expect(cartTotal([])).toBe(0);
            });
it("Тоо ширхэг 1-ээс их үед үнээр үржүүлж зөв бодно", () => {
expect(
cartTotal([
{ price: 100, quantity: 2 },
{ price: 50, quantity: 3 },
])
).toBe(350);
});
}
window.tests = tests;

`,
  },
  {
    no: '13',
    topic: 'Админ',
    icon: '✨',
    title: 'Төгсгөлийн төсөл',
    text: 'админ хуудас нь authHeaders туслах функцээр Bearer токен илгээж /api/admin/products API-аас барааны жагсаалтыг ачаалахдаа loading, error, хоосон төлөв болон хүснэгтийг удирддаг ба createProduct функцээр нэр, үнийн валидац хийж шинэ барааг илгээн амжилттай болвол талбаруудыг цэвэрлээд жагсаалтыг дахин шинэчилдэг.',
    tip: 'formatPrice(value) дээр value тоо биш (null эсвэл undefined) үед toLocaleString() алдаа өгөхөөс сэргийлж Number(value ?? 0).toLocaleString("en-US") гэж найдвартай хөрвүүлэх',
    code: `async function loadProducts() {
      setError(null);
      setLoading(true);
      try {
const response = await fetch(API, { headers: authHeaders() });
if (!response.ok) {
 throw new Error(HTTP {response.status});
}
const data = await response.json();
 setProducts(Array.isArray(data) ? data : data.products ?? []);
      } catch (err) {
              setError(err instanceof Error ? err.message : "Алдаа гарлаа");
      } finally {
              setLoading(false);
      }
}`,
  },
]

// ✏️ Хамгийн их гацсан алдаа
export const bug = {
  eyebrow: 'Хамгийн их гацсан алдаа',
  title1: 'Энэ эвдэрсэн биш байсан.',
  title2: 'Би зүгээр л ойроос харах хэрэгтэй байсан.',
  story:
    'Товч нь зөв харагдаж байсан ч дарахад юу ч болохгүй байлаа. CSS-ээ удаа дараа өөрчилсөн… гэтэл буруу газраас хайж байсан юм байна.',
  takeaway: 'Сургамж: Удаан бод. Алдааг уншаад дахин оролд.',
  steps: [
    { t: 'Шинж тэмдгийг анзаар', d: 'Товч гарч ирсэн. Дарахад юу ч болоогүй.' },
    {
      t: 'Зөв давхаргыг ол',
      d: 'Загвар биш, JavaScript-ийн ажиллагаа байсан.',
    },
    {
      t: 'Уншаад, шалгаад, мөрдөж үз',
      d: 'Console-д null элемент гарсан. ID таараагүй.',
    },
    {
      t: 'Нэгийг засаад дахин турш',
      d: 'ID-г тааруулаад дахин ачааллаад дарлаа. Ажилласан!',
    },
  ],
  diff: [
    { sign: '-', code: 'getElementById("cofee")' },
    { sign: '+', code: 'getElementById("coffee")' },
  ],
}

// ✏️ Дараагийн алхам (3 зүйл)
export const next = {
  title1: 'Олж мэдэх зүйл',
  title2: 'их үлдсэн.',
  sub: 'Энэ бол барианы шугам биш, харин сайн эхлэл.',
  items: [
    {
      icon: '🧩',
      t: 'React-ийг гүнзгийрүүлэх',
      d: 'Hook, state, дахин ашиглах компонентоор сайн дадал бүрдүүлнэ.',
    },
    {
      icon: '🌐',
      t: 'Нөгөө талыг холбох',
      d: 'API ба өгөгдлийн сан сурч, төслүүдээ илүү хэрэгтэй болгоно.',
    },
    {
      icon: '🚀',
      t: 'Бодит зүйл бүтээх',
      d: 'Өдөр тутмын нэг асуудлыг шийддэг жижиг төсөл хийнэ.',
    },
  ],
}

export const coffee = {
  price: 5000, // нэг кофены үнэ ₮
  options: [1, 2, 4], // сонголтууд (аяганы тоо)
}
