import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding data...");

  // ADMIN (idempotent)
  await prisma.user.upsert({
    where: { email: "admin@vvf.com" },
    update: {},
    create: {
      email: "admin@vvf.com",
      password: "123456",
      role: "admin",
    },
  });

  // CATEGORY CHA
  const men = await prisma.category.upsert({
    where: { slug: "thoi-trang-nam" },
    update: {},
    create: {
      name: "Thời trang nam",
      slug: "thoi-trang-nam",
    },
  });

  // CATEGORY CON
  const shirts = await prisma.category.upsert({
    where: { slug: "ao-nam" },
    update: {},
    create: {
      name: "Áo",
      slug: "ao-nam",
      parentId: men.id,
    },
  });

  const aoThun = await prisma.category.upsert({
    where: { slug: "ao-thun" },
    update: {},
    create: {
      name: "Áo thun",
      slug: "ao-thun",
      parentId: shirts.id,
    },
  });

  // PRODUCT
  const product = await prisma.product.upsert({
    where: { slug: "ao-thun-basic" },
    update: {},
    create: {
      name: "Áo thun basic",
      slug: "ao-thun-basic",
      basePrice: 150000,
      categoryId: aoThun.id,
    },
  });

  // VARIANT
  await prisma.productVariant.upsert({
    where: {
      productId_size_color: {
        productId: product.id,
        size: "M",
        color: "Đen",
      },
    },
    update: {},
    create: {
      productId: product.id,
      size: "M",
      color: "Đen",
      stock: 100,
    },
  });

  console.log("✅ Seed xong!");
}

main()
  .catch((e) => {
    console.error("❌ Seed lỗi:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
