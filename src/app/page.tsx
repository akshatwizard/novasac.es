import About from '@/components/about'
import HomeIntro from '@/components/home_intro'
import HomeMore from '@/components/home_more'
import JsonLd from '@/components/json_ld'
import { HOME_FAQS } from '@/lib/site_content'
import { faqJsonLd, staticPageMetadata } from '@/lib/seo'
// import AdditionalDetails from '@/components/additional_details'
import BentoGrid from '@/components/bento_grid'
// import Blogs from '@/components/blogs'
import ContactUs from '@/components/contact'
import Faq from '@/components/faq'
// import Hero from '@/components/hero/hero'
import Industry from '@/components/industry'
// import NewsLetter from '@/components/news_letter'
// import ProductCategory from '@/components/product_category'
import RecycledBagsSection from '@/components/recycled_bags_section'
// import Products from '@/components/new_arrival_products'
// import Promotional from '@/components/promotional'
// import Testimonials from '@/components/testimonials'
import WhyChooseUs from '@/components/why_choose_us'
// import TrendingProducts from '@/components/trending_product'

export const metadata = staticPageMetadata('/')

export default function Home() {
  return (
    <main className='overflow-hidden'>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <HomeIntro />
      <HomeMore />
      {/* <Products limit={6} /> */}
      {/* <ProductCategory /> */}
      <BentoGrid />
      <RecycledBagsSection />
      <About />
      {/* <AdditionalDetails /> */}
      {/* <Hero/> */}
      <Industry />
      {/* <TrendingProducts /> */}
      <WhyChooseUs />
      {/* <Testimonials /> */}
      {/* <Blogs /> */}
      <ContactUs />
      <Faq faqs={HOME_FAQS} moreHref="/preguntas-frecuentes" moreLabel="Ver todas las preguntas frecuentes" />
      {/* <NewsLetter /> */}
    </main>
  )
}
