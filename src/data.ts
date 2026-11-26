export type Item = {
  id: string; cat: string; icon: string; price: number; priceNoteEn: string; priceNoteAr: string;
  rating: number; reviews: number; locationEn: string; locationAr: string;
  titleEn: string; titleAr: string; descEn: string; descAr: string; detailEn: string; detailAr: string;
  metaEn: string; metaAr: string; tagEn?: string; tagAr?: string; date?: string; providerEn?: string; providerAr?: string;
}

export const PROJECT = { slug: "084-digital-asset-marketplace", accent: "#5b4def", tint: "#efedfd", icon: "image", kind: "assets" as 'assets' | 'services' | 'realestate' | 'events' | 'restaurants' }

export const CATEGORIES = [
  { id: "templates", icon: "palette", labelEn: "Templates", labelAr: "قوالب" },
  { id: "fonts", icon: "font", labelEn: "Fonts", labelAr: "خطوط" },
  { id: "graphics", icon: "image", labelEn: "Graphics", labelAr: "رسوم" },
  { id: "illustrations", icon: "paint", labelEn: "Illustrations", labelAr: "توضيحات" },
] as const

export const PRICE_BANDS = [
  { id: "under25", min: 0, max: 24.99, labelEn: "Under $25", labelAr: "أقل من 25 دولاراً" },
  { id: "25to60", min: 25, max: 60, labelEn: "$25 to $60", labelAr: "من 25 إلى 60 دولاراً" },
  { id: "over60", min: 60.01, max: 100000, labelEn: "Over $60", labelAr: "أكثر من 60 دولاراً" },
] as const

export const ITEMS: Item[] = [
  {
    id: "a1", cat: "templates", icon: "palette", price: 34.99, priceNoteEn: "per licence", priceNoteAr: "per licence",
    rating: 4.8, reviews: 127, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Minimal portfolio template", titleAr: "قالب معرض أعمال بسيط", descEn: "A clean portfolio template with six page layouts and a light and dark colour set.", descAr: "قالب معرض أعمال نظيف بستة تخطيطات للصفحات ومجموعة ألوان فاتحة وداكنة.",
    detailEn: "Includes Figma and HTML files, six page layouts, and a style guide. Licence covers one commercial project.", detailAr: "يشمل ملفات فيغما وHTML وستة تخطيطات للصفحات ودليل أنماط. الترخيص يغطي مشروعاً تجارياً واحداً.", metaEn: "Figma, HTML", metaAr: "فيغما، HTML",
    tagEn: "Bestseller", tagAr: "الأكثر مبيعاً",
  },
  {
    id: "a2", cat: "fonts", icon: "font", price: 24.5, priceNoteEn: "per licence", priceNoteAr: "per licence",
    rating: 4.9, reviews: 214, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Marwa geometric sans", titleAr: "خط مروى الهندسي", descEn: "A geometric sans family with Latin and Arabic glyphs in four weights.", descAr: "عائلة خط هندسي بلا زخارف بحروف لاتينية وعربية بأربعة أوزان.",
    detailEn: "Four weights, Latin and Arabic support, web font files included. Licence covers one commercial project.", detailAr: "أربعة أوزان ودعم لاتيني وعربي وملفات خطوط ويب. الترخيص يغطي مشروعاً تجارياً واحداً.", metaEn: "OTF, WOFF2", metaAr: "OTF, WOFF2",
    tagEn: "New", tagAr: "جديد",
  },
  {
    id: "a3", cat: "graphics", icon: "image", price: 18.75, priceNoteEn: "per pack", priceNoteAr: "per pack",
    rating: 4.6, reviews: 89, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Social post pack", titleAr: "حزمة منشورات اجتماعية", descEn: "Forty editable social post graphics sized for feeds and stories.", descAr: "أربعون رسماً لمنشورات اجتماعية قابلة للتعديل بمقاسات المنشورات والقصص.",
    detailEn: "Forty graphics in feed and story sizes, editable text layers, PNG and source files.", detailAr: "أربعون رسماً بمقاسات المنشورات والقصص وطبقات نص قابلة للتعديل وملفات PNG والمصدر.", metaEn: "PNG, source", metaAr: "PNG, المصدر",
  },
  {
    id: "a4", cat: "illustrations", icon: "paint", price: 49.99, priceNoteEn: "per pack", priceNoteAr: "per pack",
    rating: 4.7, reviews: 156, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Flat illustration set", titleAr: "مجموعة توضيحات مسطحة", descEn: "Sixty flat illustrations of people, workspaces and everyday scenes.", descAr: "ستون توضيحاً مسطحاً لأشخاص ومساحات عمل ومشاهد يومية.",
    detailEn: "Sixty illustrations in SVG and PNG, two colour themes, commercial licence for one project.", detailAr: "ستون توضيحاً بصيغتي SVG وPNG وسمتان لونيتان وترخيص تجاري لمشروع واحد.", metaEn: "SVG, PNG", metaAr: "SVG, PNG",
  },
  {
    id: "a5", cat: "templates", icon: "palette", price: 59.0, priceNoteEn: "per licence", priceNoteAr: "per licence",
    rating: 4.5, reviews: 63, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Storefront UI kit", titleAr: "مجموعة واجهة متجر", descEn: "A storefront interface kit with product, cart and checkout screens.", descAr: "مجموعة واجهة متجر بشاشات المنتج والسلة والدفع.",
    detailEn: "Twenty four screens, components and tokens, Figma source. Licence covers one commercial project.", detailAr: "أربع وعشرون شاشة ومكونات ورموز ومصدر فيغما. الترخيص يغطي مشروعاً تجارياً واحداً.", metaEn: "Figma", metaAr: "فيغما",
  },
  {
    id: "a6", cat: "fonts", icon: "font", price: 12.99, priceNoteEn: "per licence", priceNoteAr: "per licence",
    rating: 4.4, reviews: 41, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Handwritten display font", titleAr: "خط عرض بخط اليد", descEn: "A friendly handwritten display font for headlines and packaging.", descAr: "خط عرض ودود بخط اليد للعناوين والتغليف.",
    detailEn: "One weight, Latin glyphs, web font files. Licence covers one commercial project.", detailAr: "وزن واحد وحروف لاتينية وملفات خطوط ويب. الترخيص يغطي مشروعاً تجارياً واحداً.", metaEn: "OTF, WOFF2", metaAr: "OTF, WOFF2",
  },
  {
    id: "a7", cat: "graphics", icon: "image", price: 29.99, priceNoteEn: "per pack", priceNoteAr: "per pack",
    rating: 4.8, reviews: 178, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Icon set, 240 icons", titleAr: "مجموعة أيقونات، 240 أيقونة", descEn: "Two hundred and forty line icons for apps and dashboards.", descAr: "مئتان وأربعون أيقونة خطية للتطبيقات ولوحات التحكم.",
    detailEn: "240 icons in SVG, three sizes, editable stroke width.", detailAr: "240 أيقونة بصيغة SVG وثلاثة مقاسات وسماكة خط قابلة للتعديل.", metaEn: "SVG", metaAr: "SVG",
    tagEn: "Bestseller", tagAr: "الأكثر مبيعاً",
  },
  {
    id: "a8", cat: "illustrations", icon: "paint", price: 44.25, priceNoteEn: "per pack", priceNoteAr: "per pack",
    rating: 4.6, reviews: 97, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "Nature illustration pack", titleAr: "حزمة توضيحات الطبيعة", descEn: "Thirty hand drawn nature illustrations in warm earth tones.", descAr: "ثلاثون توضيحاً للطبيعة مرسوماً باليد بألوان ترابية دافئة.",
    detailEn: "Thirty illustrations in SVG and PNG, transparent backgrounds.", detailAr: "ثلاثون توضيحاً بصيغتي SVG وPNG وخلفيات شفافة.", metaEn: "SVG, PNG", metaAr: "SVG, PNG",
  },
  {
    id: "a9", cat: "templates", icon: "palette", price: 79.5, priceNoteEn: "per licence", priceNoteAr: "per licence",
    rating: 4.9, reviews: 203, locationEn: "Remote", locationAr: "عن بعد",
    titleEn: "SaaS dashboard template", titleAr: "قالب لوحة تحكم SaaS", descEn: "A dashboard template with charts, tables and settings screens.", descAr: "قالب لوحة تحكم بمخططات وجداول وشاشات إعدادات.",
    detailEn: "Eighteen screens, chart components, light theme. Licence covers one commercial project.", detailAr: "ثماني عشرة شاشة ومكونات مخططات وسمات فاتحة. الترخيص يغطي مشروعاً تجارياً واحداً.", metaEn: "Figma, HTML", metaAr: "فيغما، HTML",
    tagEn: "New", tagAr: "جديد",
  },
]
