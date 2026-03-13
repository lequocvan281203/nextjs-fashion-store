import Link from "next/link";

async function getCategories() {
  const res = await fetch("http://localhost:3000/api/categories", {
    cache: "no-store",
  });
  return res.json();
}

function CategoryTree({ categories }: { categories: any[] }) {
  return (
    <ul className="ml-4">
      {categories.map((cat) => (
        <li key={cat.id} className="mb-1">
          <Link href={`/category/${cat.slug}`} className="hover:underline">
            {cat.name}
          </Link>

          {cat.children?.length > 0 && (
            <CategoryTree categories={cat.children} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function CategoryMenu() {
  const categories = await getCategories();

  return (
    <nav className="p-4 border-r w-64">
      <h2 className="font-bold mb-3">Danh mục</h2>
      <CategoryTree categories={categories} />
    </nav>
  );
}
