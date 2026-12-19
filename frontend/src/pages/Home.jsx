import { useState } from 'react';
import Hero from '../components/Hero/Hero';
import CategorySection from '../components/CategorySection/CategorySection';
import NewArrivals from '../components/NewArrivals/NewArrivals';
import BestSellers from '../components/BestSellers/BestSellers';
import RecommendedProducts from '../components/RecommendedProducts/RecommendedProducts';
import PromotionBanner from '../components/PromotionBanner/PromotionBanner';
import WhyShopWithUs from '../components/WhyShopWithUs/WhyShopWithUs';
import ReviewSection from '../components/ReviewSection/ReviewSection';
import Newsletter from '../components/Newsletter/Newsletter';
import QuickViewModal from '../components/QuickView/QuickViewModal';
import RecentlyViewedSection from '../components/RecentlyViewed/RecentlyViewedSection';

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <Hero />
      <CategorySection />
      <NewArrivals onQuickView={setQuickViewProduct} />
      <BestSellers onQuickView={setQuickViewProduct} />
      <RecommendedProducts />
      <PromotionBanner />
      <RecentlyViewedSection />
      <WhyShopWithUs />
      <ReviewSection />
      <Newsletter />

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
}
