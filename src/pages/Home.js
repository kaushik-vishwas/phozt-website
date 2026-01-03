import React from "react";
import HeaderTwo from "../components/headerTwo";
import Hero from "../components/Hero";
import HeaderOne from "../components/headerOne";
import BlockSection from "../components/blockSection";
import OurFinestVendors from "../components/OurFinestVendors";
import SeamlessProcess from "../components/SeamlessProcess";
import ReviewsSlider from "../components/ReviewsSlider";
import TopArticles from "../components/TopArticles";
import AboutUs from "../components/AboutUs";
import RelatedLinks from "../components/RelatedLinks";
import TopSearches from "../components/TopSearches"
import VendorRegistration from "../components/VendorRegistration";
import PrimaryFooter from "../components/primaryFooter";
import SecondaryFooter from "../components/secondaryFooter";


function App() {
  return (
    <>
      <HeaderOne />
      <HeaderTwo />
      <Hero />
      <BlockSection/>
      <OurFinestVendors/>
      {/* <OurFinestDecorators/>
      <OurFinestCaterers/> */}
      <SeamlessProcess/>
      <TopArticles/>
      <ReviewsSlider/>
      <AboutUs/>
      <RelatedLinks/>
      <TopSearches/>
      <VendorRegistration/>
      <PrimaryFooter/>
      <SecondaryFooter/>


    </>
  );
}

export default App;
