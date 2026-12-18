import { BrandsStrip } from '@/components/home/BrandsStrip';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { HeroSection } from '@/components/home/HeroSection';
import { HomeFaq } from '@/components/home/HomeFaq';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ReviewsPlaceholder } from '@/components/home/ReviewsPlaceholder';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesShowcase />
      <FeaturedProducts />
      <BrandsStrip />
      <HowItWorks />
      <ReviewsPlaceholder />
      <HomeFaq />
    </>
  );
}
