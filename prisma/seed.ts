import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const adminPassword = await bcrypt.hash("admin123456", 12);
  await prisma.user.upsert({
    where: { email: "admin@zephor.com" },
    update: {},
    create: {
      name: "Admin ZEPHOR",
      email: "admin@zephor.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Categories
  const categories = [
    { name: "Camisetas", slug: "camisetas" },
    { name: "Moletons", slug: "moletons" },
    { name: "Tênis", slug: "tenis" },
    { name: "Jaquetas", slug: "jaquetas" },
    { name: "Acessórios", slug: "acessorios" },
    { name: "Calças", slug: "calcas" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  // Demo coupon
  await prisma.coupon.upsert({
    where: { code: "ZEPHOR10" },
    update: {},
    create: {
      code: "ZEPHOR10",
      type: "PERCENT",
      value: 10,
      active: true,
    },
  });

  console.log("✅ Seed completed!");
  console.log("Admin: admin@zephor.com / admin123456");
}

main().catch(console.error).finally(() => prisma.$disconnect());
