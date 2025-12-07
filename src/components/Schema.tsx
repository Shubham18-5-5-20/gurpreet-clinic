export default function Schema() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "Dr. Gurpreet’s Ultrasound & X-ray Clinic",
        "image": "https://gurpreetclinic.com/og-image.jpg", // Placeholder
        "telephone": "+919417044888",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Sector 21",
            "addressLocality": "Chandigarh",
            "postalCode": "160022",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 30.725, // Approx
            "longitude": 76.775 // Approx
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "20:00"
            }
        ],
        "priceRange": "₹₹",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "469"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
