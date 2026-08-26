import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

/** Matches shop products created by this seed (re-runnable). */

const IMG = {
  perfume1:
    "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
  perfume2:
    "https://images.unsplash.com/photo-1595425970377-c970029bf94e?w=800&q=80",
  perfume3:
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
  perfume4:
    "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80",
  perfume5:
    "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80",
  blog1:
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80",
  blog2:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80",
  blog3:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
  cat: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80",
};

async function clearSeedData() {
  //   await prisma.blogPost.deleteMany({
  //     where: { slug: { startsWith: "seed-blog-" } },
  //   });
  //   await prisma.blogCategory.deleteMany({
  //     where: { slug: { startsWith: "seed-blogcat-" } },
  //   });

  // Remove dependent rows first (DB FKs may not CASCADE on product delete).

  await prisma.orderItem.deleteMany({});
  await prisma.wishlist.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.productVariant.deleteMany({});
  await prisma.productCategory.deleteMany({});
  await prisma.productTranslation.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
}

async function seedCategories() {
  const items = [
    {
      slug: "men-cat",
      name: "Men Perfumes",
      image: IMG.cat,
      en: { title: "Men" },
      ar: { title: "للرجال" },
    },
    {
      slug: "women-cat",
      name: "Women Perfumes",
      image: IMG.perfume2,
      en: { title: "Women" },
      ar: { title: "للنساء" },
    },
    {
      slug: "unisex-cat",
      name: "Unisex Perfumes",
      image: IMG.perfume3,
      en: { title: "Unisex" },
      ar: { title: "للجنسين" },
    },
    {
      slug: "eastern-cat",
      name: "Eastern Scents",
      image: IMG.perfume4,
      en: { title: "Eastern" },
      ar: { title: "شرقي" },
    },
    {
      slug: "western-cat",
      name: "Western Scents",
      image: IMG.perfume5,
      en: { title: "Western" },
      ar: { title: "غربي" },
    },
  ];

  const created: Record<string, string> = {};
  for (const c of items) {
    const row = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        slug: c.slug,
        name: c.name,
        image: c.image,
        translations: {
          create: [
            { language: "en", title: c.en.title },
            { language: "ar", title: c.ar.title },
          ],
        },
      },
    });
    created[c.slug] = row.id;
  }
  return created;
}

type CatMap = Record<string, string>;

function linkCats(slugs: string[], map: CatMap) {
  return slugs.map((slug) => ({ categoryId: map[slug] }));
}

async function seedProducts(catMap: CatMap) {
  const products: Array<{
    slug: string;
    name: string;
    image: string;
    price: number;
    discount?: number;
    stock: number;
    cats: string[];
    varients?: Array<{
      option: string;
      optionLabel: string;
      price: number;
      stock: number;
    }>;
    en: {
      title: string;
      description: string;
      longTitle?: string;
      longDescription?: string;
    };
    ar: {
      title: string;
      description: string;
      longTitle?: string;
      longDescription?: string;
    };
  }> = [
    {
      slug: "invictus-victory-elixir",
      name: "invictus victory elixir",
      image: IMG.perfume1,
      price: 1899,
      discount: 200,
      stock: 40,
      varients: [
        {
          option: "small",
          optionLabel: "S",
          price: 1899,
          stock: 10,
        },
        {
          option: "medium",
          optionLabel: "M",
          price: 2400,
          stock: 5,
        },
      ],
      cats: ["men-cat", "western-cat"],
      en: {
        title: "Invictus Victory Elixir - Paco Rabanne",
        longTitle: "",
        description: "An intense fragrance for men who aim for victory.",
        longDescription:
          "A powerful blend of fresh lavender, black pepper, and mysterious incense. The base is warm with vanilla and tonka beans, perfect for winter nights.",
      },
      ar: {
        title: "انفيكتوس فيكتوري اليكسير - باكو رابان",
        longTitle: "",
        description: "عطر مكثف يمثل قمة القوة والانتصار للرجل العصري.",
        longDescription:
          "يفتتح العطر بنوتات منعشة من اللافندر والهل، مع قلب من البخور والقوة الغامضة. القاعدة تأتي دافئة جداً برائحة الفانيليا وحبوب التونكا، مما يجعله عطراً يدوم طويلاً، مثالي للمناسبات المسائية والشتاء.",
      },
    },
    {
      slug: "bleu-de-chanel-parfum",
      name: "bleu de chanel parfum",
      image: IMG.perfume2,
      price: 1299,
      discount: 100,
      stock: 55,
      cats: ["men-cat", "western-cat"],
      en: {
        title: "Bleu de Chanel Parfum - Most Concentrated",
        description: "A timeless and masculine fragrance for the free man.",
        longDescription:
          "A majestic accord of cedar and sandalwood. A formal fragrance designed for those who seek luxury and a lasting impression.",
      },
      ar: {
        title: "بلو شانيل بارفيوم - الأكثر تركيزاً",
        description: "عطر خشبي أوروماتيك يجسد الحرية والرجولة المطلقة.",
        longDescription:
          "الإصدار الأكثر كثافة في مجموعة بلو شانيل. يبدأ بانتعاش الحمضيات القوي ثم ينتقل بسرعة إلى قلب من خشب الأرز وخشب الصندل. عطر رسمي جداً، يعطي انطباعاً بالفخامة والوقار.",
      },
    },
    {
      slug: "dior-sauvage-elixir",
      name: "dior sauvage elixir",
      image: IMG.perfume3,
      price: 1599,
      discount: 150,
      stock: 48,
      cats: ["men-cat", "western-cat"],
      en: {
        title: "Dior Sauvage Elixir - Pure Essence",
        description:
          "An extraordinary concentration of raw freshness and spices.",
        longDescription:
          "Unique spicy opening with cinnamon and nutmeg, an exclusive lavender heart, and a rich base of amber and patchouli.",
      },
      ar: {
        title: "ديور سوفاج اليكسير - تركيز استثنائي",
        description: "جوهر عطر سوفاج بتركيز نقي وفوحان غير مسبوق.",
        longDescription:
          "يتميز بنوتات تابلية حادة من القرفة وجوز الطيب، مع لافندر (ناي) الحصري من ديور وقاعدة غنية من العنبر. عطر استثنائي في أدائه وجاذبيته.",
      },
    },
    {
      slug: "versace-eros",
      name: "versace eros",
      image: IMG.perfume4,
      price: 1749,
      discount: 170,
      stock: 35,
      cats: ["women-cat", "eastern-cat"],
      en: {
        title: "Versace Eros - Love and Passion",
        description: "A fresh and sweet fragrance for a passionate man.",
        longDescription:
          "Fresh mint, green apple, and Italian lemon opening with a sweet Madagascar vanilla base. Ideal for nightlife.",
      },
      ar: {
        title: "فرزاتشي ايروس - عطر الحب والشغف",
        description: "عطر منعش وحلو يجمع بين أوراق النعناع والفانيليا.",
        longDescription:
          "مستوحى من الأساطير اليونانية، يتميز بمقدمة من النعناع الأخضر والتفاح الإيطالي، مع قاعدة من فانيليا مدغشقر الجذابة. الخيار الأول للشباب والخروجات الليلية.",
      },
    },
    {
      slug: "asad-lattafa",
      name: "asad lattafa",
      image: IMG.perfume5,
      price: 1499,
      stock: 60,
      cats: ["unisex-cat", "eastern-cat"],
      en: {
        title: "Asad Lattafa - Luxurious Oriental",
        description: "A rich oriental fragrance with a warm spicy touch.",
        longDescription:
          "The best alternative to Sauvage Elixir with a unique oriental twist of black pepper, tobacco, and coffee notes.",
      },
      ar: {
        title: "عطر أسد - من لطافة للعطور",
        description: "عطر شرقي فاخر بلمسة تابلية دافئة وأداء قوي جداً.",
        longDescription:
          "البديل الأفضل لعطر سوفاج اليكسير بلمسة شرقية خاصة. يتميز بنوتات الفلفل الأسود والتبغ في المقدمة مع قلب من القهوة والباتشولي. فخامة عالية وسعر مناسب.",
      },
    },
    {
      slug: "one-million-royal",
      name: "Oone million royal",
      image: IMG.perfume1,
      price: 1399,
      discount: 250,
      stock: 52,
      cats: ["unisex-cat", "western-cat"],
      en: {
        title: "One Million Royal - Paco Rabanne",
        description: "A legendary woody blend for a regal impression.",
        longDescription:
          "A sophisticated mix of lavender, sage, and cedarwood. This version is woodier and fresher than the original legend.",
      },
      ar: {
        title: "وان مليون رويال - باكو رابان",
        description: "تجسيد جديد للأسطورة الذهبية بنوتات خشبية ملكية.",
        longDescription:
          "يبتعد عن السكرية المعتادة ويتجه نحو الخشبيات المنعشة. يحتوي على اللافندر والمريمية في القلب مع قاعدة من خشب الأرز والجاوي. عطر ملكي يلفت الأنظار.",
      },
    },
    {
      slug: "ysl-y-eau-de-parfum",
      name: "ysl y eau de parfum",
      image: IMG.perfume2,
      price: 1999,
      stock: 28,
      discount: 130,
      cats: ["men-cat", "western-cat"],
      en: {
        title: "YSL Y Eau de Parfum",
        description: "The fragrance for the man who follows his dreams.",
        longDescription:
          "A perfect balance of fresh ginger and sage with a strong woody amber base. Versatile and long-lasting.",
      },
      ar: {
        title: "إيف سان لوران واي - أو دي بارفيوم",
        description: "العطر المثالي للرجل الذي حقق أحلامه ويسعى للمزيد.",
        longDescription:
          "يوازن ببراعة بين الانتعاش (الزنجبيل والتفاح) وبين العمق (المريمية والعرعر). قاعدة خشبية عنبرية تعطي ثباتاً ممتازاً، وهو ملك عطور الإطراء.",
      },
    },
    {
      slug: "creed-aventus",
      name: "creed aventus",
      image: IMG.perfume3,
      price: 1649,
      stock: 42,

      cats: ["women-cat", "eastern-cat"],
      en: {
        title: "Creed Aventus - Success and Power",
        description: "The most iconic fragrance for successful men.",
        longDescription:
          "Iconic blend of pineapple, bergamot, and smoky birch for a rich, fruity, and masculine scent. The scent of billionaires.",
      },
      ar: {
        title: "كريد أفينتوس - عطر الملوك والنجاح",
        description: "العطر الأكثر شهرة وتأثيراً في عالم عطور النيش.",
        longDescription:
          "يفتتح بنوتات الأناناس والبرغموت التي تعطي انتعاشاً فاكهاً فريداً، مع قلب مدخن من خشب الأرز وقاعدة من المسك. عطر يصرخ بالثراء والنجاح.",
      },
    },
    {
      slug: "acqua-di-gio-profondo",
      name: "acqua di gio profondo",
      image: IMG.perfume4,
      price: 1199,
      stock: 70,
      cats: ["unisex-cat", "eastern-cat", "western-cat"],
      en: {
        title: "Acqua Di Gio Profondo - Armani",
        description: "Deep marine freshness and aquatic minerals.",
        longDescription:
          "Aquatic minerals, green mandarin, and aromatic essences for the ultimate clean and cool summer scent.",
      },
      ar: {
        title: "جورجيو أرماني - أكوا دي جيو بروفوندو",
        description: "غوص عميق في زرقة البحر وانتعاش المحيط.",
        longDescription:
          "النسخة البحرية الأكثر نقاءً، تحتوي على نوتات مائية معدنية تعطي إحساساً بالبرودة الفورية. يمتزج الماندارين الأخضر مع إكليل الجبل لرائحة نظيفة",
      },
    },
    {
      slug: "midnight-oud",
      name: "midnight oud",
      image: IMG.perfume5,
      price: 2099,
      stock: 22,
      cats: ["men-cat", "eastern-cat"],
      en: {
        title: "Midnight Oud - Oriental Mystery",
        description: "A mysterious smoky oriental scent for oud lovers.",
        longDescription:
          "A rich mix of incense, spicy notes, and authentic oud for a deep, smoky, and lasting evening trail.",
      },
      ar: {
        title: "منتصف الليل عود - عطر شرقي غامض",
        description: "عطر شرقي ثقيل ومكثف لعشاق رائحة العود والبخور.",
        longDescription:
          "مستوحى من فخامة الليالي الشرقية، يفتتح برائحة التوابل، ثم تظهر رائحة البخور والجاوي بوضوح. القاعدة هي البطل الحقيقي بمزيج من العود الأصيل والجلود.",
      },
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        name: p.name,
        image: p.image,
        gallery: [p.image],
        price: p.price,
        stock: p.stock,
        isPublished: true,
        maxQuantity: 3,
        translations: {
          create: [
            {
              language: "en",
              title: p.en.title,
              description: p.en.description,
              longTitle: p.en.longTitle ?? "",
              longDescription: p.en.longDescription ?? "",
            },
            {
              language: "ar",
              title: p.ar.title,
              description: p.ar.description,
              longTitle: p.ar.longTitle ?? "",
              longDescription: p.ar.longDescription ?? "",
            },
          ],
        },
        categories: {
          create: linkCats(p.cats, catMap),
        },
        variants: {
          create: [
            {
              option: "small",
              optionLabel: "S",
              price: p.price,
              stock: Math.min(p.stock, 10),
            },
            {
              option: "medium",
              optionLabel: "M",
              price: Math.round(p.price * 1.25),
              stock: Math.min(p.stock, 30),
            },
            {
              option: "large",
              optionLabel: "L",
              price: Math.round(p.price * 1.65),
              stock: Math.min(p.stock, 20),
            },
          ],
        },
      },
    });
  }
}
async function seedReviews() {
  const SEED_USERS = [
    { name: "أحمد علي", email: "ahmed@example.com" },
    { name: "Sarah Johnson", email: "sarah@example.com" },
    { name: "محمد محمود", email: "mohamed@example.com" },
    { name: "Elena Rodriguez", email: "elena@example.com" },
    { name: "عمر خالد", email: "omar@example.com" },
    { name: "Jessica Smith", email: "jess@example.com" },
  ];

  const REVIEWS_POOL = [
    {
      rating: 5,
      comment: "عطر مذهل، الثبات يدوم لأكثر من 12 ساعة وفوحانه ممتاز جداً.",
      date: "2023-06-01",
    },
    {
      rating: 5,
      comment:
        "Authentic scent, fast shipping, and great packaging. Highly recommended!",
      date: "2023-07-02",
    },
    {
      rating: 4,
      comment: "رائحة جميلة جداً وفخمة، لكن السعر مرتفع قليلاً مقارنة بالحجم.",
      date: "2024-08-03",
    },
    {
      rating: 5,
      comment:
        "The best oriental fragrance I've ever used. Perfect for winter nights.",
      date: "2025-02-04",
    },
    {
      rating: 3,
      comment:
        "الرائحة جيدة لكن الثبات لم يكن كما توقعت، ربما يحتاج لظروف جوية معينة.",
      date: "2026-03-05",
    },
    {
      rating: 5,
      comment: "I get compliments every time I wear this! A masterpiece.",
      date: "2026-04-06",
    },
  ];
  // 1. إنشاء/التأكد من وجود الـ 6 مستخدمين
  const userIds: string[] = [];
  for (const u of SEED_USERS) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        name: u.name,
      },
    });
    userIds.push(user.id);
  }

  // 2. جلب المنتجات الموجودة
  const products = await prisma.product.findMany();

  if (products.length === 0) {
    console.log("No products found. Please seed products first.");
    return;
  }

  for (const product of products) {
    console.log(`Adding 6 reviews for product: ${product.slug}`);

    for (let i = 0; i < userIds.length; i++) {
      const reviewData = REVIEWS_POOL[i]; // كل مستخدم بياخد تقييم مختلف من المصفوفة

      await prisma.review.upsert({
        where: {
          userId_productId: {
            userId: userIds[i],
            productId: product.id,
          },
        },
        update: {
          rating: reviewData.rating,
          comment: reviewData.comment,
          createdAt: new Date(reviewData.date),
        },
        create: {
          rating: reviewData.rating,
          comment: reviewData.comment,
          createdAt: new Date(reviewData.date),
          userId: userIds[i],
          productId: product.id,
        },
      });
    }

    // 3. حساب التقييمات وتحديث المنتج
    const stats = await prisma.review.aggregate({
      where: { productId: product.id },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.product.update({
      where: { id: product.id },
      data: {
        // استخدم Math.round لو عايز أرقام صحيحة زي الأكشن بتاعك
        // أو سيبها Float لو عايز دقة أكتر (مثلاً 4.5 نجمة)
        averageRating: Math.round(stats._avg.rating ?? 0),
        reviewsCount: stats._count.rating,
      },
    });
  }
}

// async function seedBlog() {
//   const blogCats = [
//     {
//       slug: "seed-blogcat-lifestyle",
//       name: "Lifestyle",
//       en: "Lifestyle",
//       ar: "نمط الحياة",
//     },
//     {
//       slug: "seed-blogcat-company",
//       name: "Company News",
//       en: "Company News",
//       ar: "أخبار الشركة",
//     },
//     {
//       slug: "seed-blogcat-tips",
//       name: "Perfume Tips",
//       en: "Perfume Tips",
//       ar: "نصائح عطرية",
//     },
//     {
//       slug: "seed-blogcat-scents",
//       name: "Scent Stories",
//       en: "Scent Stories",
//       ar: "حكايا العطور",
//     },
//   ];

//   const bcIds: string[] = [];
//   for (const bc of blogCats) {
//     const row = await prisma.blogCategory.create({
//       data: {
//         slug: bc.slug,
//         name: bc.name,
//         image: IMG.blog1,
//         translations: {
//           create: [
//             { language: "en", title: bc.en },
//             { language: "ar", title: bc.ar },
//           ],
//         },
//       },
//     });
//     bcIds.push(row.id);
//   }

//   const pickCat = (i: number) => bcIds[i % bcIds.length];

//   const posts = [
//     {
//       slug: "seed-blog-01",
//       name: "How to layer fragrances",
//       image: IMG.blog1,
//       catIndex: 2,
//       en: {
//         title: "How to layer fragrances without clashing",
//         excerpt: "Simple rules for combining notes that complement each other.",
//         content:
//           "Start with the lightest scent and build toward heavier bases.\n\nGive each layer a minute to settle before adding the next.\n\nAvoid mixing two loud ouds — balance with a clean musk instead.",
//       },
//       ar: {
//         title: "كيف تدمج العطور دون تضارب",
//         excerpt: "قواعد بسيطة لدمج النفحات المتناسقة.",
//         content:
//           "ابدأ بالأخف ثم اتجه للقواعد الأثقل.\n\nاترك كل طبقة دقيقة قبل التالية.\n\nتجنب دمج عودين قويين — وزن بمسك نظيف.",
//       },
//     },
//     {
//       slug: "seed-blog-02",
//       name: "New boutique opening",
//       image: IMG.blog2,
//       catIndex: 1,
//       en: {
//         title: "We opened a new boutique downtown",
//         excerpt: "Visit us for exclusive blends and personal consultations.",
//         content:
//           "Our new space features a testing bar and private consultation rooms.\n\nBook online or walk in during opening week for a welcome gift.",
//       },
//       ar: {
//         title: "افتتحنا معرضاً جديداً وسط البلد",
//         excerpt: "زورنا للمزيج الحصري واستشارات شخصية.",
//         content:
//           "المكان يضم ركن تجربة وغرف استشارة.\n\nاحجز أونلاين أو زرنا في أسبوع الافتتاح لهدية ترحيب.",
//       },
//     },
//     {
//       slug: "seed-blog-03",
//       name: "Summer vs winter scents",
//       image: IMG.blog3,
//       catIndex: 0,
//       en: {
//         title: "Summer vs winter: choosing the right concentration",
//         excerpt: "Heat amplifies perfume — here is what works best.",
//         content:
//           "In summer, prefer citrus and aquatic notes in lighter concentrations.\n\nWinter welcomes amber, vanilla and resinous woods.",
//       },
//       ar: {
//         title: "الصيف والشتاء: اختيار التركيز المناسب",
//         excerpt: "الحر يضخم العطر — إليك الأنسب.",
//         content:
//           "في الصيف فضّل الحمضيات والأنواع المائية بتركيز أخف.\n\nالشتاء يناسب العنبر والفانيليا والأخشاب الراتنجية.",
//       },
//     },
//     {
//       slug: "seed-blog-04",
//       name: "Oud beginners guide",
//       image: IMG.blog1,
//       catIndex: 3,
//       en: {
//         title: "Oud for beginners: where to start",
//         excerpt: "Soft introductions before jumping into heavy attars.",
//         content:
//           "Try oud blended with rose or sandalwood first.\n\nSample on skin, not paper — oud evolves for hours.",
//       },
//       ar: {
//         title: "العود للمبتدئين: من أين تبدأ",
//         excerpt: "مداخل ناعمة قبل العطور المركزة.",
//         content:
//           "جرّب عوداً ممزوجاً بالورد أو الصندل أولاً.\n\nاختبر على الجلد لا الورق — العود يتطور لساعات.",
//       },
//     },
//     {
//       slug: "seed-blog-05",
//       name: "Shelf life of perfumes",
//       image: IMG.blog2,
//       catIndex: 2,
//       en: {
//         title: "Does perfume expire? Storage tips",
//         excerpt: "Keep bottles away from light and temperature swings.",
//         content:
//           "Most perfumes last 3–5 years when stored correctly.\n\nCap tightly and avoid bathroom humidity.",
//       },
//       ar: {
//         title: "هل العطر له صلاحية؟ نصائح التخزين",
//         excerpt: "ابعد الزجاجات عن الضوء وتقلبات الحرارة.",
//         content:
//           "أغلب العطور 3–5 سنوات عند التخزين السليم.\n\nأغلق الغطاء جيداً وتجنب رطوبة الحمام.",
//       },
//     },
//     {
//       slug: "seed-blog-06",
//       name: "Gift guide",
//       image: IMG.blog3,
//       catIndex: 0,
//       en: {
//         title: "Gift guide: picking a scent for someone else",
//         excerpt: "Safe families of notes when you are unsure.",
//         content:
//           "When in doubt, fresh citrus or clean musk are crowd-pleasers.\n\nAvoid loud animalics unless you know their taste.",
//       },
//       ar: {
//         title: "دليل الهدايا: اختيار عطر لشخص آخر",
//         excerpt: "عائلات آمنة عند الشك.",
//         content:
//           "الحمضيات المنعشة أو المسك النظيف يناسبون أغلب الناس.\n\nتجنب الروائح الحيوانية القوية إلا إن عرفت ذوقهم.",
//       },
//     },
//     {
//       slug: "seed-blog-07",
//       name: "Behind the blend",
//       image: IMG.blog1,
//       catIndex: 3,
//       en: {
//         title: "Behind the blend: our signature bottle",
//         excerpt: "How we balanced rose, oud and a hint of coffee.",
//         content:
//           "The formula took eighteen iterations.\n\nCoffee adds depth without sweetness — try it on fabric too.",
//       },
//       ar: {
//         title: "خلف المزيج: زجاجتنا المميزة",
//         excerpt: "كيف وازنا الورد والعود والقهوة الخفيفة.",
//         content:
//           "استغرق الصياغة ثماني عشرة محاولة.\n\nالقهوة تضيف عمقاً دون حلاوة.",
//       },
//     },
//     {
//       slug: "seed-blog-08",
//       name: "Sustainability update",
//       image: IMG.blog2,
//       catIndex: 1,
//       en: {
//         title: "Sustainability: refill stations are live",
//         excerpt: "Bring your bottle back and save on your next purchase.",
//         content:
//           "Refills reduce packaging waste by up to 40%.\n\nAsk staff for compatible bottle shapes.",
//       },
//       ar: {
//         title: "الاستدامة: محطات إعادة التعبئة متاحة",
//         excerpt: "أعد زجاجتك ووفّر في مشترياتك القادمة.",
//         content:
//           "إعادة التعبئة تقلل النفايات حتى 40%.\n\nاسأل الفريق عن أشكال الزجاجات المتوافقة.",
//       },
//     },
//     {
//       slug: "seed-blog-09",
//       name: "Skin chemistry",
//       image: IMG.blog3,
//       catIndex: 2,
//       en: {
//         title: "Why perfume smells different on your friend",
//         excerpt: "Skin chemistry, diet and even weather play a role.",
//         content:
//           "Dry skin may project less — moisturize unscented first.\n\nThe same bottle can shift subtly by season.",
//       },
//       ar: {
//         title: "لماذا العطر يختلف على صديقك",
//         excerpt: "كيمياء الجلد والطقس لها دور.",
//         content:
//           "الجلد الجاف قد يقلل الانتشار — رطب بمرطب بلا رائحة أولاً.\n\nنفس الزجاجة قد تتغير قليلاً بالموسم.",
//       },
//     },
//     {
//       slug: "seed-blog-10",
//       name: "Travel with perfume",
//       image: IMG.blog1,
//       catIndex: 0,
//       en: {
//         title: "Traveling with perfume: sizes and leaks",
//         excerpt: "Decant, wrap, and keep away from the overhead sun.",
//         content:
//           "Use travel atomizers under 100 ml for cabin rules.\n\nWrap bottles in soft cloth inside a sealed bag.",
//       },
//       ar: {
//         title: "السفر بالعطر: الأحجام والتسريب",
//         excerpt: "عبوات صغيرة وتغليف آمن.",
//         content:
//           "استخدم عبوات أقل من 100 مل للطائرة.\n\nلف الزجاجات بقماش ناعم داخل كيس محكم.",
//       },
//     },
//   ];

//   for (const post of posts) {
//     await prisma.blogPost.create({
//       data: {
//         slug: post.slug,
//         name: post.name,
//         image: post.image,
//         isPublished: true,
//         authorName: "Etry Team",
//         categoryId: pickCat(post.catIndex),
//         translations: {
//           create: [
//             {
//               language: "en",
//               title: post.en.title,
//               excerpt: post.en.excerpt,
//               content: post.en.content,
//             },
//             {
//               language: "ar",
//               title: post.ar.title,
//               excerpt: post.ar.excerpt,
//               content: post.ar.content,
//             },
//           ],
//         },
//       },
//     });
//   }
// }

async function main() {
  // console.log("Clearing previous seed data (seed-* slugs)...");
  // await clearSeedData();

  console.log("Seeding 5 shop categories...");
  const catMap = await seedCategories();

  console.log("Seeding 10 products...");
  await seedProducts(catMap);

  //   console.log("Seeding blog (4 categories + 10 posts)...");
  //   await seedBlog();

  console.log("Seeding Reviews...");
  await seedReviews();

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
