export const categories = [
  { slug: "bombons", name: "Bombons", description: "Bombons de chocolate recheados com cupuaçu e açaí." },
  { slug: "doces", name: "Trufas e doces", description: "Trufas de castanha, brigadeiros e doce de bacuri." },
  { slug: "presentes", name: "Presentes", description: "Caixas de doces para presentear com sabores do Pará." },
] as const;

type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  pack: string;
  description: string;
  priceInCents: number;
  stock: number;
  image: string;
  imageAlt: string;
  seoTitle?: string;
  seoDescription?: string;
};

export const products: Product[] = [
  {
    slug: "bombons-de-cupuacu",
    name: "Bombons de cupuaçu",
    category: "bombons",
    pack: "Caixa com 6 unidades",
    description: "Chocolate meio amargo com recheio cremoso de cupuaçu. A fruta traz um toque ácido que equilibra a doçura do chocolate.",
    priceInCents: 3490,
    stock: 18,
    image: "/images/cupuacu.webp",
    imageAlt: "Bombons de chocolate com um deles aberto para mostrar o recheio claro de cupuaçu",
    seoTitle: "Bombons de cupuaçu, caixa com 6 unidades",
  },
  {
    slug: "bombons-de-acai",
    name: "Bombons de açaí",
    category: "bombons",
    pack: "Caixa com 6 unidades",
    description: "Casquinha de chocolate e ganache de açaí, com sabor frutado e textura macia.",
    priceInCents: 3490,
    stock: 14,
    image: "/images/acai.webp",
    imageAlt: "Bombons de chocolate com ganache roxa de açaí",
  },
  {
    slug: "trufas-de-castanha",
    name: "Trufas de castanha-do-pará",
    category: "doces",
    pack: "Caixa com 6 unidades",
    description: "Trufas de chocolate cobertas com castanha-do-pará picada para dar crocância a cada mordida.",
    priceInCents: 3890,
    stock: 12,
    image: "/images/castanha.webp",
    imageAlt: "Trufas redondas cobertas com pedaços de castanha-do-pará",
  },
  {
    slug: "brigadeiros-de-cacau",
    name: "Brigadeiros de cacau",
    category: "doces",
    pack: "Caixa com 6 unidades",
    description: "Brigadeiros macios de cacau, enrolados e cobertos com granulado de chocolate.",
    priceInCents: 2990,
    stock: 20,
    image: "/images/brigadeiro.webp",
    imageAlt: "Brigadeiros de cacau com granulado em forminhas de papel",
  },
  {
    slug: "doce-de-bacuri",
    name: "Doce de bacuri",
    category: "doces",
    pack: "Pote de 220 g",
    description: "Doce cremoso de bacuri, com o aroma marcante da fruta. Vai bem com queijo, torradas e sobremesas.",
    priceInCents: 3290,
    stock: 9,
    image: "/images/bacuri.webp",
    imageAlt: "Pote de vidro com doce dourado de bacuri e uma colher",
  },
  {
    slug: "caixa-sabores-do-para",
    name: "Caixa Sabores do Pará",
    category: "presentes",
    pack: "Caixa com 6 unidades",
    description: "Uma seleção de bombons de cupuaçu e açaí e trufas de castanha-do-pará para dividir ou presentear.",
    priceInCents: 4990,
    stock: 8,
    image: "/images/caixa.webp",
    imageAlt: "Caixa de presente aberta com uma seleção de chocolates artesanais",
  },
];

const currencyFormat = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrice(priceInCents: number) {
  return currencyFormat.format(priceInCents / 100);
}

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
