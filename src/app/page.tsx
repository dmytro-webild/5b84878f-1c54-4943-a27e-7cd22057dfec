"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Utensils, Star, Heart, CheckCircle, MapPin, Phone, Clock } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Menu", id: "menu" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="USA Restaurant"
          bottomLeftText="1515 N Main St, Monticello, IN"
          bottomRightText="+1 574-583-8179"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Monticello's Favorite Spot for Home-Style Breakfast & Comfort Food"
          description="Enjoy delicious breakfast all day, classic American meals, and friendly service loved by locals. Experience fast, welcoming service and authentic diner atmosphere."
          tag="American Diner Excellence"
          tagIcon={Utensils}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          imageSrc="http://img.b2bpic.net/free-photo/delicious-french-breakfast-with-jam-top-view_23-2150408523.jpg"
          imageAlt="Delicious breakfast plate with pancakes, eggs, bacon, and fresh coffee"
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Call Now", href: "tel:+15745838179" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Hero section for USA Restaurant"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardSixteen
          title="Why Locals Love Us"
          description="Over 1,700 five-star reviews praising our fast service, friendly staff, and authentic home-cooked meals."
          tag="4.4 Stars • 1,700+ Reviews"
          tagIcon={Star}
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              role: "Regular Customer",              company: "Local Resident",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-blonde-woman-looking-front-doing-peace-sign-isolated-olive-green-wall-with-copy-space_141793-110150.jpg",              imageAlt: "Sarah Mitchell testimonial photo"
            },
            {
              id: "2",              name: "James Chen",              role: "Family Diner",              company: "Community Member",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-man-making-call-me-gesture_1262-5627.jpg",              imageAlt: "James Chen testimonial photo"
            },
            {
              id: "3",              name: "Emily Rodriguez",              role: "Breakfast Lover",              company: "Local Visitor",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiling-young-woman-wearing-life-jacket_23-2147562086.jpg",              imageAlt: "Emily Rodriguez testimonial photo"
            },
            {
              id: "4",              name: "Michael Thompson",              role: "Repeat Guest",              company: "Community Friend",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-happy-gorgeous-woman-with-relaxed-smile-spending-nice-time-cafe_273609-9043.jpg",              imageAlt: "Michael Thompson testimonial photo"
            }
          ]}
          kpiItems={[
            { value: "1700+", label: "Customer Reviews" },
            { value: "4.4", label: "Average Rating" },
            { value: "15+", label: "Years Serving Monticello" }
          ]}
          animationType="slide-up"
          ariaLabel="Customer testimonials and reviews section"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="A Local Favorite in Monticello"
          description="Since opening our doors, USA Restaurant has become a cherished tradition for families, friends, and breakfast lovers throughout Monticello and beyond. Our commitment to home-style cooking, generous portions, and genuine hospitality has made us the go-to destination for classic American comfort food. From early morning breakfast enthusiasts to dinner crowds, we pride ourselves on delivering fast, friendly service and authentic diner atmosphere that keeps guests coming back."
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/group-young-women-having-dinner-wine-together_23-2148454135.jpg"
          imageAlt="Family enjoying meals together at USA Restaurant"
          useInvertedBackground={false}
          buttons={[
            { text: "Get Directions", href: "https://maps.google.com/maps/search/1515+N+Main+St,+Monticello,+IN+47960" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="About USA Restaurant section"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyThree
          title="Why Customers Love Us"
          description="Discover what makes USA Restaurant the heart of Monticello's dining scene."
          tag="Our Strengths"
          tagIcon={CheckCircle}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "1",              title: "Breakfast Served All Day",              tags: ["Popular", "Always Available"],
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-pancakes-plate-breakfast-with-jam-spoon_23-2148417354.jpg?_wi=1",              imageAlt: "Golden pancakes with butter and syrup"
            },
            {
              id: "2",              title: "Huge Menu Selection",              tags: ["Diverse", "Something for Everyone"],
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-burger-ingredients_23-2148235086.jpg?_wi=1",              imageAlt: "Delicious American cheeseburger"
            },
            {
              id: "3",              title: "Fast, Friendly Service",              tags: ["Quick", "Welcoming Staff"],
              imageSrc: "http://img.b2bpic.net/free-photo/happy-friends-sitting-cafe_23-2148422400.jpg?_wi=1",              imageAlt: "Cozy diner interior with booth seating"
            },
            {
              id: "4",              title: "Home-Style Cooking",              tags: ["Fresh", "Authentic"],
              imageSrc: "http://img.b2bpic.net/free-photo/barbecue-ribs_74190-5539.jpg?_wi=1",              imageAlt: "Tender BBQ ribs with coleslaw"
            },
            {
              id: "5",              title: "Affordable Prices",              tags: ["Value", "Fair Pricing"],
              imageSrc: "http://img.b2bpic.net/free-photo/vegetable-salad-bowl-table_23-2148080018.jpg?_wi=1",              imageAlt: "Fresh garden salad with vegetables"
            },
            {
              id: "6",              title: "Dine-In & Takeout",              tags: ["Flexible", "Convenient"],
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-cup-coffee-with-foam-red-cup-saucer_140725-14040.jpg?_wi=1",              imageAlt: "Fresh cup of hot coffee"
            }
          ]}
          ariaLabel="Why customers love USA Restaurant"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardFour
          title="Menu Preview"
          description="Explore our extensive menu featuring breakfast favorites, lunch and dinner classics, and family specials."
          tag="Food Categories"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "breakfast-1",              name: "Pancakes & Waffles",              price: "Starting at $6.99",              variant: "Buttermilk, Blueberry, Chocolate Chip",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-pancakes-plate-breakfast-with-jam-spoon_23-2148417354.jpg?_wi=2",              imageAlt: "Fluffy pancakes with syrup and butter"
            },
            {
              id: "breakfast-2",              name: "Egg Platters",              price: "Starting at $7.49",              variant: "With Bacon, Sausage, or Ham",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-burger-ingredients_23-2148235086.jpg?_wi=2",              imageAlt: "Classic eggs and bacon breakfast"
            },
            {
              id: "lunch-1",              name: "American Burgers",              price: "Starting at $8.99",              variant: "Cheeseburger, Bacon Burger, Double Burger",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-burger-ingredients_23-2148235086.jpg?_wi=3",              imageAlt: "Gourmet American cheeseburger"
            },
            {
              id: "lunch-2",              name: "BBQ Ribs",              price: "Starting at $14.99",              variant: "Half Rack, Full Rack with Sides",              imageSrc: "http://img.b2bpic.net/free-photo/barbecue-ribs_74190-5539.jpg?_wi=2",              imageAlt: "Smoky BBQ ribs with coleslaw"
            },
            {
              id: "lunch-3",              name: "Fresh Salads",              price: "Starting at $9.99",              variant: "Garden, Caesar, Greek, House Special",              imageSrc: "http://img.b2bpic.net/free-photo/vegetable-salad-bowl-table_23-2148080018.jpg?_wi=2",              imageAlt: "Crisp garden salad with fresh vegetables"
            },
            {
              id: "lunch-4",              name: "Seafood Specials",              price: "Starting at $13.99",              variant: "Fish & Chips, Shrimp Plate, Combo Platter",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-cup-coffee-with-foam-red-cup-saucer_140725-14040.jpg?_wi=2",              imageAlt: "Gourmet seafood options"
            }
          ]}
          ariaLabel="Menu preview section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Visit Us?"
          description="Call us today to reserve a table, ask about our daily specials, or place a takeout order. We're open 6 AM – 9 PM every day."
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/happy-friends-sitting-cafe_23-2148422400.jpg?_wi=2"
          imageAlt="Welcoming interior of USA Restaurant"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Any questions or special requests? Let us know!",            rows: 4,
            required: false
          }}
          buttonText="Send Inquiry"
          ariaLabel="Contact form section"
        />
      </div>

      <div id="cta-final" data-section="cta-final">
        <HeroBillboardScroll
          title="Ready for the Best Breakfast in Monticello?"
          description="Visit USA Restaurant today and discover why locals have loved us for over 15 years. Open every day from 6 AM – 9 PM."
          tag="Visit Us Now"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Call Now: +1 574-583-8179", href: "tel:+15745838179" },
            { text: "Get Directions", href: "https://maps.google.com/maps/search/1515+N+Main+St,+Monticello,+IN+47960" }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Final call to action section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="USA Restaurant"
          copyrightText="© 2025 USA Restaurant. All rights reserved. 1515 N Main St, Monticello, IN 47960 • +1 574-583-8179"
          socialLinks={[
            { icon: Phone, href: "tel:+15745838179", ariaLabel: "Call USA Restaurant" },
            { icon: MapPin, href: "https://maps.google.com/maps/search/1515+N+Main+St,+Monticello,+IN+47960", ariaLabel: "Visit USA Restaurant location" },
            { icon: Clock, href: "#", ariaLabel: "Hours: 6 AM - 9 PM Daily" }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}
