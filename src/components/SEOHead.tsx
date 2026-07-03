import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  serviceName?: string;
  location?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords = "global digital marketing, SEO services, PPC advertising, social media marketing, brand design, web development, TrendZ Marketers, Raviteja Erram, Aditya Varma",
  canonicalUrl,
  ogImage = "https://trendzmarketers.com/og-image.jpg",
  serviceName,
  location = "Global Operations"
}) => {
  const fullTitle = title.includes('TrendZ Marketers') ? title : `${title} | TrendZ Marketers`;
  const baseUrl = "https://trendzmarketers.com";
  const fullCanonicalUrl = canonicalUrl ? `${baseUrl}${canonicalUrl}` : baseUrl;

  // Ensure title is under 60 characters
  const optimizedTitle = fullTitle.length > 60 ? fullTitle.substring(0, 57) + '...' : fullTitle;
  
  // Ensure description is under 160 characters
  const optimizedDescription = description.length > 160 ? description.substring(0, 157) + '...' : description;

  const structuredData = serviceName ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": optimizedDescription,
    "provider": {
      "@type": "Organization",
      "name": "TrendZ Marketers",
      "url": baseUrl,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Global Operations",
        "addressRegion": "India, UK, Europe",
        "name": "Global Operations - India, UK, Europe"
      },
      "founder": [
        {
          "@type": "Person",
          "name": "Raviteja Erram",
          "jobTitle": "Founder & Creative Director",
          "age": 27
        },
        {
          "@type": "Person",
          "name": "Aditya Varma",
          "jobTitle": "Strategic Partner & Business Development"
        }
      ]
    },
    "areaServed": {
      "@type": "Place",
      "name": "Global Operations - India, UK, US"
    },
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": fullCanonicalUrl,
      "servicePhone": "+91-8008804248"
    }
  } : null;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{optimizedTitle}</title>
      <meta name="title" content={optimizedTitle} />
      <meta name="description" content={optimizedDescription} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={optimizedTitle} />
      <meta property="og:description" content={optimizedDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="TrendZ Marketers" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonicalUrl} />
      <meta property="twitter:title" content={optimizedTitle} />
      <meta property="twitter:description" content={optimizedDescription} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="geo.region" content="IN-AP" />
      <meta name="geo.placename" content={location} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;