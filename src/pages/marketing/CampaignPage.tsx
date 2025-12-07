import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getCampaignBySlug } from '../../services/campaignService';
import { getProductsByIds } from '../../services/productService';
import { Campaign, Product } from '../../types';
import LoadingSpinner from '../../components/LoadingSpinner';
import ProductCard from '../../components/ProductCard';

const CampaignPage: React.FC = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCampaignData = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        const campaignData = await getCampaignBySlug(slug);
        
        if (campaignData) {
          setCampaign(campaignData);
          const productData = await getProductsByIds(campaignData.productIds);
          setProducts(productData);
        } else {
          setCampaign(null);
        }
      } catch (error) {
        console.error(`Failed to fetch campaign data for slug ${slug}:`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaignData();
  }, [slug]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!campaign) {
    return <div className="text-center py-20">{t('campaign.notFound')}</div>;
  }

  return (
    <div>
      {/* Campaign Hero Section */}
      <div 
        className="relative text-white text-center py-20 px-6 rounded-2xl shadow-2xl mb-12 overflow-hidden bg-slate-800"
      >
        <img 
            src={campaign.heroImageUrl}
            alt={campaign.title}
            className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{campaign.title}</h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            {campaign.description}
            </p>
        </div>
      </div>

      {/* Products Section */}
      <h2 className="text-3xl font-bold mb-8 text-center text-slate-700">
        {t('campaign.productsTitle')}
      </h2>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
         <div className="text-center py-16">
            <p>{t('home.noProductsFound')}</p>
         </div>
      )}
    </div>
  );
};

export default CampaignPage;
