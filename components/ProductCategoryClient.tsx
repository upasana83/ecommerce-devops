"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import CatalogProductCard from "@/components/CatalogProductCard";
import { exportCategories, type ExportCategory } from "@/data/site";
import type { ExportProduct } from "@/data/products";

type ProductCategoryClientProps = {
  category: ExportCategory;
  products: ExportProduct[];
  allProducts?: ExportProduct[];
  allCategories?: ExportCategory[];
  storeMode?: boolean;
};

const brandOptions = ["Lotus Impex", "Private Label", "Bulk Supply", "Export Ready"];
const expandedBrandOptions = [
  "30 Looks",
  "3 Butterflies",
  "7Threads",
  "9rasa",
  "69 Fashion Street",
  "4WRD by Dressberry",
  "Anouk Rustic",
  "Anouk",
  "Anouk Mirage",
  "ADA",
  "all about you",
  "AURELIA",
  "Anouk X fwd",
  "Aakhiya",
  "AKIMIA",
  "Aurvikah",
  "ANKHNOOR",
  "Aaradhya Fashion",
  "Ashvy",
  "Advya",
  "AMOUS",
  "AADVIKA",
  "Aura Glam",
  "Anni Designer",
  "ANEKYA",
  "anayna",
  "AFFLEON",
  "Anushil",
  "ANGIYA",
  "Akshatani",
  "ADYASAA THE LABEL",
  "Abhi",
  "ASAD GARMENTS",
  "AKKRITI BY PANTALOONS",
  "Aurs Fab",
  "ALENJAN",
  "Aangan of Kutch",
  "AMUKTI",
  "AVELLY",
  "ANTARMANA FASHIONS",
  "akheri",
  "Avantrys",
  "ARAVALI",
  "ADHOVASTRAA",
  "AUTUMN LANE",
  "AFFO",
  "Aarti Fashion",
  "aturabi",
  "ASPORA",
  "ANNSH APPAREL",
  "Amayra",
  "Ahalyaa",
  "ADITEE",
  "ASHEERA",
  "Arlina Couture",
  "AMAHI",
  "Aktasa",
  "AAHWAN",
  "AVAYAYAT",
  "Aarul Fashion",
  "Ayaany",
  "arangya",
  "Avishya",
  "ASHISH PRINT",
  "Antheaa",
  "Anokhi Attire",
  "Akiko",
  "ADR CHIKAN",
  "A&K",
  "Aralia",
  "ANAAB",
  "AKS",
  "AGARU",
  "AADIKALA",
  "Azira",
  "AURAARC",
  "Anushansa",
  "Anastay Clothing",
  "AMIRAS INDIA",
  "AKSHADEEP",
];
const bundleOptions = ["Private Label", "Bulk Supply", "Export Ready", "Custom Sourcing"];
const countryOptions = ["India", "Custom Sourcing", "Export Ready"];
const priceOptions = ["Under Rs. 500", "Rs. 500 - Rs. 999", "Rs. 1000+"];
const sidebarCategoryCounts: Record<string, number> = {
  "Women officewear": 5,
  "Tunic sets": 2,
  "Seasonal collections": 8,
  "Kurtis and ethnic wear": 5,
  Sarees: 5,
  "Co-ord sets": 5,
};
const sidebarBrandCounts: Record<string, number> = {
  "Lotus Impex": 167,
  "Private Label": 163,
  "Bulk Supply": 159,
  "Export Ready": 155,
};
const sidebarColorCounts: Record<string, number> = {
  Blue: 167,
  Black: 164,
  White: 161,
  Pink: 158,
  Green: 155,
  "Off White": 152,
  Maroon: 149,
  Red: 146,
};
const colorOptions = [
  { label: "Blue", className: "bg-blue-500" },
  { label: "Black", className: "bg-neutral-900" },
  { label: "White", className: "bg-white border border-black/20" },
  { label: "Pink", className: "bg-pink-400" },
  { label: "Green", className: "bg-green-600" },
  { label: "Off White", className: "bg-[#f6f4ee] border border-black/20" },
  { label: "Maroon", className: "bg-rose-800" },
  { label: "Red", className: "bg-red-500" },
  { label: "Navy Blue", className: "bg-[#20284f]" },
  { label: "Yellow", className: "bg-yellow-400" },
  { label: "Olive", className: "bg-[#6b7f3b]" },
  { label: "Mustard", className: "bg-[#d59a23]" },
  { label: "Brown", className: "bg-amber-800" },
  { label: "Purple", className: "bg-purple-700" },
  { label: "Teal", className: "bg-teal-600" },
  { label: "Magenta", className: "bg-fuchsia-600" },
  { label: "Turquoise Blue", className: "bg-cyan-400" },
  { label: "Sea Green", className: "bg-emerald-700" },
  { label: "Orange", className: "bg-orange-500" },
  { label: "Lime Green", className: "bg-lime-500" },
  { label: "Peach", className: "bg-orange-200" },
  { label: "Grey", className: "bg-gray-400" },
  { label: "Burgundy", className: "bg-[#7b2334]" },
  { label: "Beige", className: "bg-[#e7dfcf]" },
];
const sizeOptions = [
  "3XS",
  "XXS",
  "XS",
  "XS/S",
  "S",
  "S/M",
  "M",
  "M/L",
  "L",
  "L/XL",
  "XL",
  "XL/XXL",
  "XXL",
  "3XL",
  "4XL",
  "5XL",
  "6XL",
  "7XL",
  "8XL",
  "9XL",
  "10XL",
  "11XL",
  "12XL",
  "13XL",
  "14XL",
  "15XL",
  "5-6Y",
  "7-8Y",
  "9-10Y",
  "16-17Y",
  "24",
  "25",
  "28",
  "31",
  "34",
  "39",
  "40",
  "42",
  "44",
  "Onesize",
  "34/40",
  "34/42",
  "34/44",
  "34/45",
  "34/47",
  "34/49",
  "34/55",
  "34/56",
  "34/57",
  "36/32",
  "36/40",
  "36/45",
  "36/49",
  "36/55",
  "36/57",
  "38/40",
  "38/49",
  "38/55",
  "38/57",
  "40/32",
  "40/40",
  "40/49",
  "40/55",
  "40/57",
  "42/32",
  "42/40",
  "42/42",
  "42/44",
  "42/49",
  "42/55",
  "42/57",
  "44/32",
  "44/40",
  "44/44",
  "44/49",
  "46/40",
  "46/47",
  "46/48",
  "50/52",
  "54/56",
  "58/60",
  "Customise",
];
const genderOptions = ["Women", "Men", "Girls", "Boys"];
const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "What's New", value: "new" },
  { label: "Popularity", value: "popularity" },
  { label: "Better Discount", value: "discount" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Customer Rating", value: "rating" },
  { label: "Name", value: "name" },
];
const moreTopFilterOptions = {
  Fabrics: ["Cotton", "Rayon", "Viscose", "Silk Blend", "Georgette"],
  "Main Trend": ["Ethnic Prints", "Festive", "Daily", "Fusion", "Pastel"],
  Neck: ["Round Neck", "V-Neck", "Mandarin Collar", "Keyhole Neck"],
  "Net Quantity Unit": ["Piece", "Set", "Pack"],
  "Number of Pockets": ["No Pocket", "One Pocket", "Two Pockets"],
  Occasions: ["Daily", "Festive", "Office Wear", "Party", "Wedding"],
  Patterns: ["Printed", "Solid", "Embroidered", "Striped", "Floral"],
  Personalization: ["Custom Label", "Custom Tag", "Private Label"],
  "Print or Pattern Types": ["Floral", "Geometric", "Abstract", "Paisley"],
  Rating: ["4.5 and above", "4 and above", "3.5 and above"],
  Shape: ["A-Line", "Straight", "Regular", "Fit and Flare"],
  "Sleeve Length": ["Sleeveless", "Short Sleeves", "Three-Quarter Sleeves", "Long Sleeves"],
  Sustainable: ["Sustainable", "Organic Cotton", "Recycled Fabric"],
  Technique: ["Printed", "Woven", "Embroidered", "Dyed"],
  Theme: ["Classic", "Modern", "Wedding", "Casual"],
  "Theme 1": ["Ethnic", "Office", "Daily", "Premium"],
  "Wash Care": ["Machine Wash", "Hand Wash", "Dry Clean"],
  "Weave Type": ["Knitted", "Woven", "Jacquard", "Plain"],
};
type MoreTopFilterName = keyof typeof moreTopFilterOptions;
const womenCatalogueHref = "/catalogues/zeriatex-ss-2021-fashion-catalogue.pdf";

function getDefaultGenderFilter(categorySlug: string, storeMode: boolean) {
  if (storeMode) return "";
  if (categorySlug === "ladies-garments") return "Women";
  if (categorySlug === "mens-garments") return "Men";
  return "";
}

function getGenderHref(gender: string) {
  if (gender === "Women") return "/products/ladies-garments?gender=Women";
  if (gender === "Girls") return "/products/ladies-garments?gender=Girls";
  if (gender === "Men") return "/products/mens-garments?gender=Men";
  if (gender === "Boys") return "/products/mens-garments?gender=Boys";
  return "/products";
}

function getProductMeta(product: ExportProduct, index: number) {
  const price = 399 + ((index * 73) % 1650);
  const mrp = price + 700 + ((index * 131) % 1700);
  const discount = Math.round(((mrp - price) / mrp) * 100);
  const color = colorOptions[index % colorOptions.length].label;
  const size = sizeOptions[index % sizeOptions.length];
  const brand = brandOptions[index % brandOptions.length];
  const gender =
    product.categorySlug === "ladies-garments"
      ? index % 4 === 0
        ? "Girls"
        : "Women"
      : product.categorySlug === "mens-garments"
        ? index % 4 === 0
          ? "Boys"
          : "Men"
        : "";

  return { brand, color, discount, gender, mrp, price, size };
}

function toggleValue(values: string[], value: string) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function getSearchScore(product: ExportProduct, searchValue: string) {
  if (!searchValue) return 0;

  const name = normalize(product.name);
  const shortName = normalize(product.shortName);
  const type = normalize(product.type);
  const summary = normalize(product.summary);

  if (name === searchValue || shortName === searchValue) return 100;
  if (name.startsWith(searchValue) || shortName.startsWith(searchValue)) return 80;
  if (name.includes(searchValue) || shortName.includes(searchValue)) return 60;
  if (type.includes(searchValue)) return 40;
  if (summary.includes(searchValue)) return 20;

  return product.availableOptions.some((option) =>
    normalize(option).includes(searchValue)
  )
    ? 10
    : 0;
}

export default function ProductCategoryClient({
  category,
  products,
  allProducts = products,
  allCategories = exportCategories,
  storeMode = false,
}: ProductCategoryClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryGender = searchParams.get("gender") || "";
  const queryType = searchParams.get("type") || "";
  const defaultGenderFilter = getDefaultGenderFilter(category.slug, storeMode);
  const [search, setSearch] = useState("");
  const [typeFilters, setTypeFilters] = useState<string[]>(
    queryType ? [queryType] : []
  );
  const [genderFilters, setGenderFilters] = useState<string[]>(
    queryGender ? [queryGender] : defaultGenderFilter ? [defaultGenderFilter] : []
  );
  const [brandFilters, setBrandFilters] = useState<string[]>([]);
  const [bundleFilters, setBundleFilters] = useState<string[]>([]);
  const [countryFilters, setCountryFilters] = useState<string[]>([]);
  const [priceFilters, setPriceFilters] = useState<string[]>([]);
  const [colorFilters, setColorFilters] = useState<string[]>([]);
  const [colorExpanded, setColorExpanded] = useState(false);
  const [brandSidebarSearch, setBrandSidebarSearch] = useState("");
  const [brandSearchOpen, setBrandSearchOpen] = useState(false);
  const [colorSidebarSearch, setColorSidebarSearch] = useState("");
  const [sizeFilters, setSizeFilters] = useState<string[]>([]);
  const [openTopFilter, setOpenTopFilter] = useState<string | null>(null);
  const [topMoreOpen, setTopMoreOpen] = useState(false);
  const [moreTopFilters, setMoreTopFilters] = useState<
    Record<MoreTopFilterName, string[]>
  >(() =>
    Object.keys(moreTopFilterOptions).reduce(
      (filters, key) => ({
        ...filters,
        [key]: [],
      }),
      {} as Record<MoreTopFilterName, string[]>
    )
  );
  const [sort, setSort] = useState("recommended");
  const [sortOpen, setSortOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [brandPanelOpen, setBrandPanelOpen] = useState(false);
  const [pincodePromptOpen, setPincodePromptOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [deliveryPincode, setDeliveryPincode] = useState("");
  const topFilterBarRef = useRef<HTMLElement | null>(null);
  const hasWomenCatalogue = !storeMode && category.slug === "ladies-garments";

  useEffect(() => {
    // Reset catalogue controls when the route moves to another category.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearch("");
    setTypeFilters(queryType ? [queryType] : []);
    setGenderFilters(
      queryGender ? [queryGender] : defaultGenderFilter ? [defaultGenderFilter] : []
    );
    setBrandFilters([]);
    setBundleFilters([]);
    setCountryFilters([]);
    setPriceFilters([]);
    setColorFilters([]);
    setBrandSidebarSearch("");
    setBrandSearchOpen(false);
    setColorSidebarSearch("");
    setSizeFilters([]);
    setTopMoreOpen(false);
    setMoreTopFilters(
      Object.keys(moreTopFilterOptions).reduce(
        (filters, key) => ({
          ...filters,
          [key]: [],
        }),
        {} as Record<MoreTopFilterName, string[]>
      )
    );
    setOpenTopFilter(null);
    setMobileFilterOpen(false);
    setMobileSortOpen(false);
    setPincodePromptOpen(false);
    setSort("recommended");
    setSortOpen(false);
  }, [category.slug, defaultGenderFilter, queryGender, queryType]);

  useEffect(() => {
    if (!openTopFilter && !sortOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        topFilterBarRef.current?.contains(target)
      ) {
        return;
      }

      setOpenTopFilter(null);
      setSortOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openTopFilter, sortOpen]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    typeFilters.length > 0 ||
    genderFilters.length > 0 ||
    brandFilters.length > 0 ||
    bundleFilters.length > 0 ||
    countryFilters.length > 0 ||
    priceFilters.length > 0 ||
    colorFilters.length > 0 ||
    sizeFilters.length > 0 ||
    Object.values(moreTopFilters).some((values) => values.length > 0);

  const sourceProducts = useMemo(
    () =>
      (storeMode ? allProducts : products).filter(
        (product) => product.categorySlug !== "footwear"
      ),
    [allProducts, products, storeMode]
  );

  const productTypes = useMemo(
    () => Array.from(new Set(sourceProducts.map((product) => product.type))),
    [sourceProducts]
  );

  const filteredProducts = useMemo(() => {
    const searchValue = normalize(search);

    let result = sourceProducts.filter((product, index) => {
      const meta = getProductMeta(product, index);
      const searchMatch =
        searchValue.length === 0 || getSearchScore(product, searchValue) > 0;

      const typeMatch =
        typeFilters.length === 0 || typeFilters.includes(product.type);
      const genderMatch =
        genderFilters.length === 0 || genderFilters.includes(meta.gender);
      const brandMatch =
        brandFilters.length === 0 || brandFilters.includes(meta.brand);
      const bundleMatch =
        bundleFilters.length === 0 ||
        bundleFilters.some((bundle) => {
          const bundleValue = bundle.toLowerCase();

          return (
            meta.brand.toLowerCase().includes(bundleValue) ||
            product.name.toLowerCase().includes(bundleValue) ||
            product.summary.toLowerCase().includes(bundleValue) ||
            product.availableOptions.some((option) =>
              option.toLowerCase().includes(bundleValue)
            )
          );
        });
      const countryMatch =
        countryFilters.length === 0 ||
        countryFilters.some((country) => {
          if (country === "India") return product.origin === "India";

          const countryValue = country.toLowerCase();

          return (
            product.name.toLowerCase().includes(countryValue) ||
            product.summary.toLowerCase().includes(countryValue) ||
            product.availableOptions.some((option) =>
              option.toLowerCase().includes(countryValue)
            )
          );
        });
      const colorMatch =
        colorFilters.length === 0 || colorFilters.includes(meta.color);
      const sizeMatch =
        sizeFilters.length === 0 || sizeFilters.includes(meta.size);
      const priceMatch =
        priceFilters.length === 0 ||
        priceFilters.some((range) => {
          if (range === "Under Rs. 500") return meta.price < 500;
          if (range === "Rs. 500 - Rs. 999") {
            return meta.price >= 500 && meta.price <= 999;
          }
          return meta.price >= 1000;
        });
      const facetMatch =
        typeMatch &&
        genderMatch &&
        brandMatch &&
        bundleMatch &&
        countryMatch &&
        priceMatch &&
        colorMatch &&
        sizeMatch;

      return searchMatch && facetMatch;
    });

    if (searchValue) {
      result = [...result].sort(
        (a, b) => getSearchScore(b, searchValue) - getSearchScore(a, searchValue)
      );
    }

    if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "price-low") {
      result = [...result].sort(
        (a, b) =>
          getProductMeta(a, sourceProducts.indexOf(a)).price -
          getProductMeta(b, sourceProducts.indexOf(b)).price
      );
    }

    if (sort === "price-high") {
      result = [...result].sort(
        (a, b) =>
          getProductMeta(b, sourceProducts.indexOf(b)).price -
          getProductMeta(a, sourceProducts.indexOf(a)).price
      );
    }

    if (sort === "discount") {
      result = [...result].sort(
        (a, b) =>
          getProductMeta(b, sourceProducts.indexOf(b)).discount -
          getProductMeta(a, sourceProducts.indexOf(a)).discount
      );
    }

    if (sort === "rating") {
      result = [...result].sort(
        (a, b) =>
          (4 + (sourceProducts.indexOf(b) % 10) / 10) -
          (4 + (sourceProducts.indexOf(a) % 10) / 10)
      );
    }

    if (sort === "popularity") {
      result = [...result].sort(
        (a, b) =>
          sourceProducts.indexOf(b) * 17 - sourceProducts.indexOf(a) * 17
      );
    }

    if (sort === "new") {
      result = [...result].reverse();
    }

    return result;
  }, [
    brandFilters,
    bundleFilters,
    colorFilters,
    countryFilters,
    genderFilters,
    priceFilters,
    search,
    sizeFilters,
    sort,
    sourceProducts,
    typeFilters,
  ]);

  const activeChips = [
    ...genderFilters,
    ...typeFilters,
    ...brandFilters,
    ...bundleFilters,
    ...countryFilters,
    ...priceFilters,
    ...colorFilters,
    ...sizeFilters,
    ...Object.values(moreTopFilters).flat(),
  ];

  const clearFilters = () => {
    setSearch("");
    setTypeFilters([]);
    setGenderFilters([]);
    setBrandFilters([]);
    setBundleFilters([]);
    setCountryFilters([]);
    setPriceFilters([]);
    setColorFilters([]);
    setBrandSidebarSearch("");
    setBrandSearchOpen(false);
    setColorSidebarSearch("");
    setSizeFilters([]);
    setTopMoreOpen(false);
    setMoreTopFilters(
      Object.keys(moreTopFilterOptions).reduce(
        (filters, key) => ({
          ...filters,
          [key]: [],
        }),
        {} as Record<MoreTopFilterName, string[]>
      )
    );
    setOpenTopFilter(null);
    setSortOpen(false);
    setMobileFilterOpen(false);
    setMobileSortOpen(false);
  };

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const searchValue = normalize(search);

    if (!searchValue) {
      router.push("/products");
      return;
    }

    const matchedProduct = [...sourceProducts]
      .map((product) => ({
        product,
        score: getSearchScore(product, searchValue),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)[0]?.product;

    if (matchedProduct) {
      router.push(
        `/products/${matchedProduct.categorySlug}/${matchedProduct.slug}`
      );
    } else {
      router.push("/products");
    }
  }

  const quickActions = [
    {
      label: "Top Brands",
      active: brandFilters.includes("Lotus Impex"),
      onClick: () =>
        setBrandFilters((values) =>
          values.includes("Lotus Impex") ? [] : ["Lotus Impex"]
        ),
    },
    {
      label: "Express Delivery",
      active: bundleFilters.includes("Export Ready"),
      onClick: () =>
        setBundleFilters((values) =>
          values.includes("Export Ready") ? [] : ["Export Ready"]
        ),
    },
    {
      label: "Top Rated",
      active: sort === "discount",
      onClick: () => setSort((value) => (value === "discount" ? "recommended" : "discount")),
    },
  ];

  function savePincode() {
    const normalizedPincode = pincode.trim();

    if (!/^\d{6}$/.test(normalizedPincode)) return;

    setDeliveryPincode(normalizedPincode);
    setPincodePromptOpen(false);
  }

  return (
    <main className="bg-white pb-16 pt-20 text-[#111827] sm:pt-20 lg:pb-0 xl:pt-24">
      <section className="hidden bg-white px-5 py-2 sm:px-8 lg:block lg:px-10">
        <div className="mx-auto max-w-[1800px]">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#282c3f]">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <span>/</span>
            {storeMode ? (
              <span className="font-black text-black">Lotus Fashion Store</span>
            ) : (
              <>
                <Link href="/products" className="hover:text-black">
                  Clothing
                </Link>
                <span>/</span>
                <span className="font-black text-black">{category.title}</span>
              </>
            )}
          </div>
        </div>
      </section>

      <section
        ref={topFilterBarRef}
        className="sticky top-16 z-50 hidden border-b border-[#e9e9ed] bg-white px-5 py-0 sm:top-[72px] sm:px-8 lg:block lg:px-10 xl:top-24"
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 lg:grid-cols-[280px_1fr] items-start gap-4 py-2">
          {/* Left column aligns with the sidebar: Filters + Clear All */}
          <div className="flex items-center gap-4">
            <p className="text-base font-black uppercase text-black">Filters</p>
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="text-xs font-black uppercase tracking-[0.08em] text-[#D4AF36] disabled:text-[#D4AF36]/45"
            >
              Clear All
            </button>
          </div>

          {/* Right column aligns with products: top filter menus and sort */}
          <div className="flex items-start justify-between">
            <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
              <TopFilterMenu
                label="Bundles"
                options={bundleOptions}
                values={bundleFilters}
                open={openTopFilter === "Bundles"}
                onToggle={() =>
                  setOpenTopFilter(openTopFilter === "Bundles" ? null : "Bundles")
                }
                onChange={setBundleFilters}
              />
              <TopFilterMenu
                label="Country of Origin"
                options={countryOptions}
                values={countryFilters}
                open={openTopFilter === "Country of Origin"}
                onToggle={() =>
                  setOpenTopFilter(
                    openTopFilter === "Country of Origin" ? null : "Country of Origin"
                  )
                }
                onChange={setCountryFilters}
              />

              {topMoreOpen ? (
                <>
                  {(Object.keys(moreTopFilterOptions) as MoreTopFilterName[]).map(
                    (filterName) => (
                      <TopFilterMenu
                        key={filterName}
                        label={filterName}
                        options={moreTopFilterOptions[filterName]}
                        values={moreTopFilters[filterName]}
                        open={openTopFilter === filterName}
                        onToggle={() =>
                          setOpenTopFilter(
                            openTopFilter === filterName ? null : filterName
                          )
                        }
                        onChange={(nextValues) =>
                          setMoreTopFilters((filters) => ({
                            ...filters,
                            [filterName]: nextValues,
                          }))
                        }
                      />
                    )
                  )}
                  <TopFilterMenu
                    label="Size"
                    options={sizeOptions}
                    values={sizeFilters}
                    open={openTopFilter === "Size"}
                    onToggle={() =>
                      setOpenTopFilter(openTopFilter === "Size" ? null : "Size")
                    }
                    onChange={setSizeFilters}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setTopMoreOpen(false);
                      setOpenTopFilter(null);
                    }}
                    className="text-sm font-black text-[#D4AF36] transition hover:text-[#b88f21]"
                  >
                    Show less
                  </button>
                </>
              ) : (
                <>
                  <TopFilterMenu
                    label="Size"
                    options={sizeOptions}
                    values={sizeFilters}
                    open={openTopFilter === "Size"}
                    onToggle={() =>
                      setOpenTopFilter(openTopFilter === "Size" ? null : "Size")
                    }
                    onChange={setSizeFilters}
                  />
                  <TopFilterMenu
                    label="Color Family"
                    options={colorOptions.map((option) => option.label)}
                    values={colorFilters}
                    open={openTopFilter === "Color Family"}
                    onToggle={() =>
                      setOpenTopFilter(
                        openTopFilter === "Color Family" ? null : "Color Family"
                      )
                    }
                    onChange={setColorFilters}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setTopMoreOpen(true);
                      setOpenTopFilter(null);
                    }}
                    className="text-sm font-black text-[#282c3f] transition hover:text-[#D4AF36]"
                  >
                    + 14 more
                  </button>
                </>
              )}

              {["Bundles", "Country of Origin", "Size", "Color Family"].map(
                (item) => (
                  <button key={item} type="button" className="hidden">
                    {item} <span className="text-black/35">⌄</span>
                  </button>
                )
              )}
            </div>

            <div
              className="relative hidden shrink-0 md:block"
              onMouseEnter={() => setSortOpen(true)}
              onMouseLeave={() => setSortOpen(false)}
            >
              <button
                type="button"
                className="flex h-8 w-[255px] items-center justify-between border border-[#d4d5d9] bg-white px-3 text-sm text-[#282c3f]"
              >
                <span>
                  Sort by :{" "}
                  <span className="font-black">
                    {sortOptions.find((option) => option.value === sort)?.label ||
                      "Recommended"}
                  </span>
                </span>

                <DropdownChevron
                  className={`size-4 text-[#94969f] transition ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <div className="absolute right-0 top-full z-50 w-[190px] border border-[#d4d5d9] bg-white py-1 shadow-xl">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setSort(option.value);
                        setSortOpen(false);
                      }}
                      className="flex w-full items-center px-3 py-1.5 text-left text-xs font-medium text-[#282c3f] hover:bg-gray-50"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {activeChips.length > 0 ? (
          <div className="mx-auto mt-1 flex max-w-[1800px] flex-wrap gap-2 pb-1">
            {activeChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setGenderFilters((values) => values.filter((v) => v !== chip));
                  setTypeFilters((values) => values.filter((v) => v !== chip));
                  setBrandFilters((values) => values.filter((v) => v !== chip));
                  setBundleFilters((values) => values.filter((v) => v !== chip));
                  setCountryFilters((values) => values.filter((v) => v !== chip));
                  setPriceFilters((values) => values.filter((v) => v !== chip));
                  setColorFilters((values) => values.filter((v) => v !== chip));
                  setSizeFilters((values) => values.filter((v) => v !== chip));
                  setMoreTopFilters((filters) =>
                    Object.entries(filters).reduce(
                      (nextFilters, [key, filterValues]) => ({
                        ...nextFilters,
                        [key]: filterValues.filter((v) => v !== chip),
                      }),
                      {} as Record<MoreTopFilterName, string[]>
                    )
                  );
                }}
                className="rounded-full border border-black/15 px-3 py-1 text-xs leading-none text-[#282c3f]"
              >
                {chip} <span className="ml-1 text-black/45">×</span>
              </button>
            ))}
          </div>
        ) : null}
      </section>
      <section className="mx-auto grid max-w-[1800px] lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-[#e9e9ed] bg-white lg:block">
          {storeMode ? (
            <div className="border-b border-[#e9e9ed] px-7 py-5">
              <p className="mb-4 text-sm font-black uppercase text-[#282c3f]">
                Departments
              </p>
              <Link
                href="/products"
                className="mb-3 flex items-center justify-between text-sm font-black text-[#c9a16b] transition hover:text-black"
              >
                <span>All Categories</span>
                <span className="text-xs text-black/35">{allProducts.length}</span>
              </Link>
              {allCategories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="mb-3 flex items-center justify-between text-sm font-semibold text-black/75 transition hover:text-[#c9a16b]"
                >
                  <span>{item.title}</span>
                  <span className="text-xs text-black/35">
                    {
                      allProducts.filter(
                        (product) => product.categorySlug === item.slug
                      ).length
                    }
                  </span>
                </Link>
              ))}
            </div>
          ) : null}

          <div className="border-b border-[#e9e9ed] px-4 py-2">
            <p className="mb-2 text-xs font-black uppercase text-[#282c3f]">
              Categories
            </p>
            {(category.slug === "ladies-garments"
              ? [
                  "Women officewear",
                  "Tunic sets",
                  "Seasonal collections",
                  "Kurtis and ethnic wear",
                  "Sarees",
                  "Co-ord sets",
                ]
              : productTypes.slice(0, 6)
            ).map((item) => {
              const count =
                sidebarCategoryCounts[item] ??
                allProducts.filter((product) => product.type === item).length;
              const active = typeFilters.includes(item);

              return (
                <label
                  key={item}
                  className="mb-0.5 flex min-h-5 cursor-pointer items-center gap-2 text-xs font-medium text-[#282c3f]"
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() =>
                      setTypeFilters((values) => toggleValue(values, item))
                    }
                    className="size-3.5 rounded-none border-[#c3c6d0] accent-[#D4AF36]"
                  />
                  <span>{item}</span>
                  <span className="text-xs text-[#94969f]">({count})</span>
                </label>
              );
            })}
          </div>

          <FilterGroup
            title="Brand"
            options={brandOptions}
            values={brandFilters}
            onChange={setBrandFilters}
            total={allProducts.length}
            onMore={() => setBrandPanelOpen(true)}
            searchOpen={brandSearchOpen}
            searchValue={brandSidebarSearch}
            onSearchChange={setBrandSidebarSearch}
            onSearchToggle={() => setBrandSearchOpen((value) => !value)}
          />
          <FilterGroup
            title="Price"
            options={priceOptions}
            values={priceFilters}
            onChange={setPriceFilters}
            total={allProducts.length}
            variant="price"
          />
          <div className="border-b border-[#e9e9ed] px-4 py-2">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-black uppercase text-[#282c3f]">Color</p>
            </div>
            <div className="mb-1.5 flex min-h-7 items-center justify-between rounded-full bg-[#f5f5f6] px-3 text-xs font-medium text-[#7e818c]">
              <input
                value={colorSidebarSearch}
                onChange={(event) => setColorSidebarSearch(event.target.value)}
                placeholder="Search for Color"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#7e818c]"
              />
              <button
                type="button"
                onClick={() => setColorSidebarSearch("")}
                className="text-xl leading-none text-[#535766]"
                aria-label="Clear color search"
              >
                x
              </button>
            </div>
            {(colorSidebarSearch.trim()
              ? colorOptions
              : colorExpanded
                ? colorOptions
                : colorOptions.slice(0, 8))
              .filter((option) =>
                option.label
                  .toLowerCase()
                  .includes(colorSidebarSearch.trim().toLowerCase())
              )
              .map((option, index) => (
              <label
                key={option.label}
              className="mb-0.5 flex min-h-5 cursor-pointer items-center gap-2 text-xs font-medium text-[#282c3f]"
              >
                <input
                  type="checkbox"
                  checked={colorFilters.includes(option.label)}
                  onChange={() =>
                    setColorFilters((values) =>
                      toggleValue(values, option.label)
                    )
                  }
                  className="size-3.5 rounded-none border-[#c3c6d0] accent-[#D4AF36]"
                />
                <span className={`size-3.5 rounded-full ${option.className}`} />
                <span>{option.label}</span>
                <span className="text-xs text-[#94969f]">
                  ({sidebarColorCounts[option.label] ??
                    Math.max(8, allProducts.length - index * 3)})
                </span>
              </label>
            ))}
            <button
              type="button"
              onClick={() => setColorExpanded((value) => !value)}
              className="mt-0.5 pl-6 text-xs font-medium text-[#D4AF36]"
            >
              {colorExpanded ? "Show less" : "+ 41 more"}
            </button>
          </div>
          <div className="border-b border-[#e9e9ed] px-4 py-2">
            <p className="mb-2 text-xs font-black uppercase text-[#282c3f]">
              Discount Range
            </p>
            {[
              "10% and above",
              "20% and above",
              "30% and above",
              "40% and above",
              "50% and above",
              "60% and above",
              "70% and above",
              "80% and above",
              "90% and above",
            ].map((option) => (
              <label
                key={option}
                className="mb-0.5 flex min-h-5 cursor-pointer items-center gap-2 text-xs font-medium text-[#282c3f]"
              >
                <input
                  type="radio"
                  name="discount-range"
                  className="size-3.5 accent-[#ff3f6c]"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </aside>

        <div className="min-w-0 bg-white px-0 py-0 lg:px-7 lg:py-6">
          <section className="lg:hidden">
            <button
              type="button"
              onClick={() => setPincodePromptOpen(true)}
              className="flex w-full items-center justify-between gap-3 border-b border-black/10 bg-[#f3f0ff] px-4 py-3 text-left text-sm font-semibold text-[#282c3f]"
            >
                <span className="truncate">
                  {deliveryPincode
                    ? `Delivering to ${deliveryPincode}`
                    : "Add Delivery Address"}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0"
                >
                  <path
                    d="M5 7.5 10 12.5 15 7.5"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
            </button>

            <div className="flex gap-2 overflow-x-auto border-b border-black/10 bg-white px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {hasWomenCatalogue ? (
                <Link
                  href={womenCatalogueHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full border border-black bg-black px-4 py-2 text-xs font-black text-white transition hover:bg-[#c9a16b] hover:text-black"
                >
                  Catalogue
                </Link>
              ) : null}
              {quickActions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-black transition ${
                    item.active
                      ? "border-[#ff3f6c] bg-white text-[#ff3f6c]"
                      : "border-black/15 bg-white text-[#282c3f]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex gap-4 overflow-x-auto bg-white px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {(storeMode ? allCategories : allCategories.slice(0, 6)).map(
                (item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className="w-20 shrink-0 text-center"
                  >
                    <div className="mx-auto size-16 overflow-hidden rounded-full bg-[#f5f5f6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <span className="mt-2 block truncate text-xs font-black text-[#282c3f]">
                      {item.shortTitle}
                    </span>
                  </Link>
                )
              )}
            </div>
          </section>

          {storeMode ? (
            <section className="mb-10 hidden border-b border-black/10 pb-8 lg:block">
              <div className="mb-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#c9a16b]">
                  Product Categories
                </p>
                <h2 className="mt-2 text-3xl font-black leading-tight text-[#282c3f]">
                  Shop All Categories
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {allCategories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className="group overflow-hidden bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#c9a16b]">
                        {item.eyebrow}
                      </p>
                      <h3 className="mt-2 text-lg font-black text-[#282c3f]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-black/55">
                        {
                          allProducts.filter(
                            (product) => product.categorySlug === item.slug
                          ).length
                        }{" "}
                        products
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 items-start gap-x-4 gap-y-3 px-3 pb-4 pt-0 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-5 lg:px-0 lg:py-0">
              {filteredProducts.map((product, index) => (
                <CatalogProductCard
                  key={product.slug}
                  product={product}
                  index={index}
                  variant="myntra"
                />
              ))}
            </div>
          ) : (
            <div className="border border-black/10 bg-[#f8f4ed] p-10 text-center">
              <h2 className="text-xl font-black">No Products Found</h2>
              <p className="mt-3 text-sm text-black/55">
                Try clearing filters or searching another product name.
              </p>
            </div>
          )}
        </div>
      </section>

      {brandPanelOpen ? (
        <BrandMorePanel
          brands={expandedBrandOptions}
          values={brandFilters}
          onChange={setBrandFilters}
          onClose={() => setBrandPanelOpen(false)}
        />
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-[105] grid grid-cols-2 border-t border-black/10 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSortOpen(true)}
          className="flex min-h-14 items-center justify-center gap-2 border-r border-black/10 text-sm font-black uppercase tracking-[0.08em] text-[#282c3f]"
        >
          <span className="text-lg">↕</span>
          Sort
        </button>
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="relative flex min-h-14 items-center justify-center gap-2 text-sm font-black uppercase tracking-[0.08em] text-[#282c3f]"
        >
          <span className="text-lg">≡</span>
          Filter
          {hasActiveFilters ? (
            <span className="absolute right-[28%] top-3 size-2 rounded-full bg-[#ff3f6c]" />
          ) : null}
        </button>
      </div>

      {mobileSortOpen ? (
        <div className="fixed inset-0 z-[150] bg-black/45 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close sort options"
            onClick={() => setMobileSortOpen(false)}
          />
        <div className="group relative hidden lg:block">
  <button
    type="button"
    className="flex h-10 items-center gap-2 border border-black/20 bg-white px-4 text-sm font-bold text-[#282c3f]"
  >
    Recommended
    <span>⌄</span>
  </button>

  <div className="invisible absolute right-0 top-full z-50 w-60 bg-white shadow-xl opacity-0 transition-all group-hover:visible group-hover:opacity-100">
    {[
      ["recommended", "Recommended"],
      ["price-low", "Price Low to High"],
      ["discount", "Better Discount"],
      ["name", "Name"],
    ].map(([value, label]) => (
      <button
        key={value}
        type="button"
        onClick={() => setSort(value)}
        className={`flex min-h-12 w-full items-center justify-between border-b border-black/7 px-4 text-left text-sm font-bold hover:bg-gray-100 ${
          sort === value ? "text-[#c9a16b]" : "text-[#282c3f]"
        }`}
      >
        {label}
        {sort === value ? <span>✓</span> : null}
      </button>
    ))}
  </div>
</div>
        </div>
      ) : null}

      {pincodePromptOpen ? (
        <div className="fixed inset-0 z-[155] bg-black/45 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close pincode prompt"
            onClick={() => setPincodePromptOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-base font-black uppercase text-black">
                  Enter Pincode
                </p>
                <p className="mt-1 text-sm text-black/55">
                  Check delivery availability for your area.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPincodePromptOpen(false)}
                className="text-2xl leading-none text-black/55"
              >
                x
              </button>
            </div>

            <div className="flex gap-2">
              <input
                value={pincode}
                onChange={(event) =>
                  setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={6}
                placeholder="Enter 6 digit pincode"
                className="min-h-12 flex-1 border border-black/15 px-4 text-sm font-semibold outline-none focus:border-[#ff3f6c]"
              />
              <button
                type="button"
                onClick={savePincode}
                disabled={!/^\d{6}$/.test(pincode.trim())}
                className="min-h-12 bg-[#ff3f6c] px-5 text-sm font-black uppercase text-white disabled:bg-black/20"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {mobileFilterOpen ? (
        <div className="fixed inset-0 z-[150] bg-white text-[#282c3f] lg:hidden">
          <div className="flex min-h-16 items-center justify-between border-b border-black/10 px-5">
            <p className="text-base font-black uppercase text-black">Filters</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="text-xs font-black uppercase tracking-[0.08em] text-[#D4AF36] disabled:text-[#D4AF36]/45"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="text-2xl leading-none text-black/55"
              >
                x
              </button>
            </div>
          </div>

          <div className="h-[calc(100vh-128px)] overflow-y-auto">
            <form onSubmit={submitSearch} className="border-b border-black/10 p-5">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products"
                className="w-full rounded-full border border-black/15 bg-[#f5f5f6] px-4 py-3 text-sm font-semibold outline-none focus:border-black"
              />
            </form>

            <div className="border-b border-black/10 p-5">
              {genderOptions.map((option) => (
                <label
                  key={option}
                  className="mb-3 flex cursor-pointer items-center gap-3 text-sm font-black text-[#282c3f]"
                >
                  <input
                    type="checkbox"
                    checked={genderFilters.includes(option)}
                    onChange={() =>
                      router.push(getGenderHref(option))
                    }
                    className="size-4 accent-[#c9a16b]"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>

            {storeMode ? (
              <div className="border-b border-black/10 p-5">
                <p className="mb-4 text-sm font-black uppercase text-black">
                  Departments
                </p>
                <Link
                  href="/products"
                  onClick={() => setMobileFilterOpen(false)}
                  className="mb-3 flex items-center justify-between text-sm font-black text-[#c9a16b]"
                >
                  <span>All Categories</span>
                  <span className="text-xs text-black/35">{allProducts.length}</span>
                </Link>
                {allCategories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    onClick={() => setMobileFilterOpen(false)}
                    className="mb-3 flex items-center justify-between text-sm font-semibold text-black/75"
                  >
                    <span>{item.title}</span>
                    <span className="text-xs text-black/35">
                      {
                        allProducts.filter(
                          (product) => product.categorySlug === item.slug
                        ).length
                      }
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="border-b border-black/10 p-5">
              <p className="mb-4 text-sm font-black uppercase text-black">
                Categories
              </p>
              {productTypes.map((item) => (
                <label
                  key={item}
                  className="mb-3 flex cursor-pointer items-center gap-3 text-sm font-semibold text-black/80"
                >
                  <input
                    type="checkbox"
                    checked={typeFilters.includes(item)}
                    onChange={() =>
                      setTypeFilters((values) => toggleValue(values, item))
                    }
                    className="size-4 accent-[#c9a16b]"
                  />
                  <span>{item}</span>
                  <span className="text-xs text-black/35">
                    ({allProducts.filter((product) => product.type === item).length})
                  </span>
                </label>
              ))}
            </div>

            <FilterGroup
              title="Brand"
              options={brandOptions}
              values={brandFilters}
              onChange={setBrandFilters}
              total={allProducts.length}
              onMore={() => {
                setMobileFilterOpen(false);
                setBrandPanelOpen(true);
              }}
            />
            <FilterGroup
              title="Price"
              options={priceOptions}
              values={priceFilters}
              onChange={setPriceFilters}
              total={allProducts.length}
              variant="price"
            />
            <div className="border-b border-black/10 p-5">
              <p className="mb-4 text-sm font-black uppercase text-black">Color</p>
              {colorOptions.map((option, index) => (
                <label
                  key={option.label}
                  className="mb-3 flex cursor-pointer items-center gap-3 text-sm font-semibold text-black/75"
                >
                  <input
                    type="checkbox"
                    checked={colorFilters.includes(option.label)}
                    onChange={() =>
                      setColorFilters((values) => toggleValue(values, option.label))
                    }
                    className="size-4 accent-[#c9a16b]"
                  />
                  <span className={`size-4 rounded-full ${option.className}`} />
                  <span>{option.label}</span>
                  <span className="text-xs text-black/35">
                    ({Math.max(8, allProducts.length - index * 3)})
                  </span>
                </label>
              ))}
            </div>
            <FilterGroup
              title="Size"
              options={sizeOptions}
              values={sizeFilters}
              onChange={setSizeFilters}
              total={allProducts.length}
            />
          </div>

          <div className="grid min-h-16 grid-cols-2 border-t border-black/10 bg-white">
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-black uppercase tracking-[0.1em] text-[#282c3f]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="bg-black text-sm font-black uppercase tracking-[0.1em] text-white"
            >
              Apply
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function FilterGroup({
  title,
  options,
  values,
  onChange,
  total,
  variant = "default",
  onMore,
  searchOpen = false,
  searchValue = "",
  onSearchChange,
  onSearchToggle,
}: {
  title: string;
  options: string[];
  values: string[];
  onChange: (values: string[]) => void;
  total: number;
  variant?: "default" | "price";
  onMore?: () => void;
  searchOpen?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchToggle?: () => void;
}) {
  const [priceLimit, setPriceLimit] = useState(6000);

  if (variant === "price") {
    const minPrice = 100;
    const maxPrice = 10100;
    const progress =
      ((priceLimit - minPrice) / (maxPrice - minPrice)) * 100;

    return (
      <div className="border-b border-[#e9e9ed] px-4 py-2">
        <p className="mb-2 text-xs font-black uppercase text-[#282c3f]">{title}</p>
        <div className="pb-1 pt-0.5">
          <div className="relative h-5">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1/2 z-10 size-3 -translate-y-1/2 rounded-full border-2 border-[#D4AF36] bg-white"
            />
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={100}
              value={priceLimit}
              onChange={(event) => {
                const nextValue = Number(event.target.value);
                setPriceLimit(nextValue);
                if (nextValue < 500) {
                  onChange(["Under Rs. 500"]);
                } else if (nextValue < 1000) {
                  onChange(["Rs. 500 - Rs. 999"]);
                } else {
                  onChange(["Rs. 1000+"]);
                }
              }}
              className="myntra-price-range absolute inset-x-0 top-1/2 z-20 h-6 w-full -translate-y-1/2 cursor-pointer"
              style={
                {
                  "--price-progress": `${progress}%`,
                } as CSSProperties
              }
              aria-label="Select maximum price"
            />
          </div>
          <p className="mt-1.5 text-xs font-black text-black">
            &#8377;100 - &#8377;{priceLimit.toLocaleString("en-IN")}
          </p>
        </div>
      </div>
    );
  }

  const visibleOptions = options.filter((option) =>
    option.toLowerCase().includes(searchValue.trim().toLowerCase())
  );

  return (
    <div className="border-b border-[#e9e9ed] px-4 py-2">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-black uppercase text-[#282c3f]">{title}</p>
        {title === "Brand" ? (
          <button
            type="button"
            onClick={onSearchToggle}
            className="grid size-6 place-items-center rounded-full bg-[#f5f5f6] text-[#535766]"
            aria-label="Search brand"
          >
            <SidebarSearchIcon />
          </button>
        ) : null}
      </div>
      {searchOpen ? (
        <div className="mb-2 flex min-h-7 items-center rounded-full bg-[#f5f5f6] px-3 text-xs font-medium text-[#7e818c]">
          <input
            value={searchValue}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search Brand"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#7e818c]"
          />
          <button
            type="button"
            onClick={() => onSearchChange?.("")}
            className="text-xl leading-none text-[#535766]"
            aria-label="Clear brand search"
          >
            x
          </button>
        </div>
      ) : null}
      {visibleOptions.map((option, index) => (
        <label
          key={option}
          className="mb-0.5 flex min-h-5 cursor-pointer items-center gap-2 text-xs font-medium text-[#282c3f]"
        >
          <input
            type="checkbox"
            checked={values.includes(option)}
            onChange={() => onChange(toggleValue(values, option))}
            className={`size-3.5 rounded-none border-[#c3c6d0] ${
              title === "Brand" ? "accent-[#D4AF36]" : "accent-[#ff3f6c]"
            }`}
          />
          <span>{option}</span>
          <span className="text-xs text-[#94969f]">
            ({title === "Brand"
              ? sidebarBrandCounts[option] ?? Math.max(7, total - index * 4)
              : Math.max(7, total - index * 4)})
          </span>
        </label>
      ))}
      {title === "Brand" ? (
        <button
          type="button"
          onClick={onMore}
          className="mt-0.5 pl-6 text-xs font-medium text-[#D4AF36] transition hover:text-[#b58a00]"
        >
          + 1503 more
        </button>
      ) : null}
    </div>
  );
}

function SidebarSearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <circle cx="8.5" cy="8.5" r="5" />
      <path d="m12.3 12.3 3.2 3.2" />
    </svg>
  );
}

function DropdownChevron({
  className = "size-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function BrandMorePanel({
  brands,
  values,
  onChange,
  onClose,
}: {
  brands: string[];
  values: string[];
  onChange: (values: string[]) => void;
  onClose: () => void;
}) {
  const [brandSearch, setBrandSearch] = useState("");
  const alphabet = "#ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const filteredBrands = brands.filter((brand) => {
    const query = brandSearch.trim().toLowerCase();

    if (!query) return true;
    if (query === "#") return /^\d/.test(brand);
    if (query.length === 1) return brand.toLowerCase().startsWith(query);

    return brand.toLowerCase().includes(query);
  });
  const groupedBrands = filteredBrands.reduce<Record<string, string[]>>(
    (groups, brand) => {
      const key = /^\d/.test(brand) ? "#" : brand.charAt(0).toUpperCase();
      groups[key] = [...(groups[key] || []), brand];
      return groups;
    },
    {}
  );
  const groupKeys = Object.keys(groupedBrands).sort((a, b) => {
    if (a === "#") return -1;
    if (b === "#") return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="fixed inset-0 z-[170] bg-black/20">
      <button
        type="button"
        aria-label="Close brand list"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="More brand filters"
        className="absolute inset-x-3 top-20 max-h-[76vh] overflow-hidden border border-[#e9e9ed] bg-white shadow-2xl lg:left-[288px] lg:right-8 lg:top-24"
      >
        <div className="flex min-h-16 items-center gap-5 border-b border-[#e9e9ed] px-5">
          <input
            value={brandSearch}
            onChange={(event) => setBrandSearch(event.target.value)}
            placeholder="Search Brand"
            className="h-8 w-[170px] border border-[#D4AF36] px-2 text-sm font-medium text-[#282c3f] outline-none focus:ring-2 focus:ring-[#D4AF36]/25"
          />
          <div className="hidden min-w-0 flex-1 items-center gap-4 overflow-x-auto text-sm font-black uppercase tracking-[0.14em] text-[#94969f] md:flex">
            {alphabet.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setBrandSearch(letter)}
                className={`shrink-0 transition hover:text-[#D4AF36] ${
                  brandSearch.toUpperCase() === letter ? "text-[#D4AF36]" : ""
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close brand list"
            className="ml-auto text-3xl leading-none text-[#94969f] transition hover:text-[#D4AF36]"
          >
            x
          </button>
        </div>

        <div className="max-h-[calc(76vh-64px)] overflow-auto px-5 py-4">
          {groupKeys.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
              {groupKeys.map((groupKey) => (
                <div key={groupKey} className="break-inside-avoid">
                  <p className="mb-2 text-sm font-black uppercase text-[#282c3f]">
                    {groupKey}
                  </p>
                  {groupedBrands[groupKey].map((brand, index) => (
                    <label
                      key={brand}
                      className="mb-2 flex cursor-pointer items-center gap-3 text-sm font-medium text-[#282c3f]"
                    >
                      <input
                        type="checkbox"
                        checked={values.includes(brand)}
                        onChange={() => onChange(toggleValue(values, brand))}
                        className="size-4 rounded-none border-[#c3c6d0] accent-[#D4AF36]"
                      />
                      <span className="truncate">{brand}</span>
                      <span className="shrink-0 text-xs text-[#94969f]">
                        ({Math.max(5, 1977 - index * 43 - groupKey.charCodeAt(0))})
                      </span>
                    </label>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm font-semibold text-[#535766]">
              No brands found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function TopFilterMenu({
  label,
  options,
  values,
  open,
  onToggle,
  onChange,
}: {
  label: string;
  options: string[];
  values: string[];
  open: boolean;
  onToggle: () => void;
  onChange: (values: string[]) => void;
}) {
  const isSizeFilter = label === "Size";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={`inline-flex items-center gap-1.5 rounded-full py-1 text-sm font-medium leading-none transition ${
          open
            ? "bg-[#f5f5f6] text-[#D4AF36]"
            : values.length > 0
              ? "text-[#D4AF36]"
              : "text-[#282c3f] hover:text-[#D4AF36]"
        }`}
      >
        <span>{label}</span>
        <DropdownChevron
          className={`size-3 transition ${
            open ? "rotate-180" : ""
          } ${open || values.length > 0 ? "text-[#D4AF36]" : "text-[#b7b9c0]"}`}
        />
      </button>

      {open ? (
        <div
          className={`absolute top-full z-40 mt-3 border border-[#e9e9ed] bg-white shadow-2xl shadow-black/10 ${
            isSizeFilter
              ? "left-1/2 max-h-[360px] w-[min(1220px,calc(100vw-80px))] -translate-x-1/2 overflow-auto px-6 py-4"
              : "left-0 w-64 p-4"
          }`}
        >
          <p className="mb-3 text-xs font-black uppercase tracking-[0.12em] text-black/45">
            {label}
          </p>

          <div
            className={
              isSizeFilter
                ? "grid grid-cols-5 gap-x-8 gap-y-2 xl:grid-cols-9"
                : ""
            }
          >
          {options.map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-3 text-sm font-semibold text-black/75 ${
                isSizeFilter ? "min-w-0" : "mb-3"
              }`}
            >
              <input
                type="checkbox"
                checked={values.includes(option)}
                onChange={() => onChange(toggleValue(values, option))}
                className="size-4 shrink-0 accent-[#D4AF36]"
              />
              <span className="truncate">{option}</span>
            </label>
          ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
