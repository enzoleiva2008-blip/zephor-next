import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { BrandStatement } from "@/components/home/BrandStatement";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { PromoBar } from "@/components/home/PromoBar";

export default function HomePage() {
  return (
    <>
      <PromoBar />
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <BrandStatement />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
