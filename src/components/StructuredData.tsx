import Script from 'next/script';

export default function StructuredData() {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";
    
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "GymAndFitnessCenter",
        "@id": "https://trewefitgym.com",
        "name": "Trewe Fit Gym & Yoga Studio",
        "alternateName": "Trewe Fit",
        "description": "Premium fitness center and yoga studio in Balussery, Kozhikode, Kerala. 4.9★ rating (45 reviews). State-of-the-art equipment, personal training, yoga classes, group fitness programs, and expert guidance.",
        "image": "https://trewefitgym.com/og-image.jpg",
        "logo": "https://trewefitgym.com/logo.png",
        "url": "https://trewefitgym.com",
        "telephone": `+${whatsappNumber}`,
        "email": "contact@trewefitgym.com",
        "priceRange": "₹₹",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Nanaminda 14 - Valavu",
            "addressLocality": "Balussery",
            "addressRegion": "Kozhikode",
            "postalCode": "673613",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "11.5385625",
            "longitude": "75.8439375"
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ],
                "opens": "06:00",
                "closes": "23:00"
            }
        ],
        "sameAs": [
            "https://www.facebook.com/trewefitgym",
            "https://www.instagram.com/trewefitgym",
            "https://www.google.com/maps/place/Trewe+Fit+Gym"
        ],
        "amenityFeature": [
            {
                "@type": "LocationFeatureSpecification",
                "name": "Personal Training"
            },
            {
                "@type": "LocationFeatureSpecification",
                "name": "Group Classes"
            },
            {
                "@type": "LocationFeatureSpecification",
                "name": "Modern Equipment"
            },
            {
                "@type": "LocationFeatureSpecification",
                "name": "Locker Facilities"
            }
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Membership Plans",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Day Pass"
                    },
                    "price": "200",
                    "priceCurrency": "INR"
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Monthly Membership"
                    },
                    "price": "1200",
                    "priceCurrency": "INR"
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Annual Membership"
                    },
                    "price": "12000",
                    "priceCurrency": "INR"
                }
            ]
        }
    };

    return (
        <Script
            id="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            strategy="beforeInteractive"
        />
    );
}
