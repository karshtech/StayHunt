// Default data for StayHunt (users, amenities, PG properties, and cities)
window.STAYHUNT_SEED_DATA = {
    users: [
        {
            id: 1,
            name: 'Harsh Maurya',
            email: 'student@karsh.in',
            password: 'student123',
            phone: '9876543210',
            role: 'user',
            created_at: '2026-01-15T10:30:00Z'
        },
        {
            id: 2,
            name: 'StayHunt Admin',
            email: 'admin@karsh.in',
            password: 'karshh',
            phone: '9876543211',
            role: 'admin',
            created_at: '2026-01-10T09:00:00Z'
        }
    ],
    amenities: [
        { id: 1, name: 'High-Speed Wi-Fi', icon: 'bi-wifi' },
        { id: 2, name: 'Nutritious Meals (3 Times)', icon: 'bi-egg-fried' },
        { id: 3, name: 'Laundry Service', icon: 'bi-basket2' },
        { id: 4, name: 'Air Conditioning (AC)', icon: 'bi-snow' },
        { id: 5, name: '24/7 CCTV Security', icon: 'bi-camera-video' },
        { id: 6, name: 'Power Backup', icon: 'bi-lightning-charge' },
        { id: 7, name: 'Daily Housekeeping', icon: 'bi-stars' },
        { id: 8, name: 'Two-Wheeler Parking', icon: 'bi-p-circle' },
        { id: 9, name: 'Geyser / Hot Water', icon: 'bi-droplet' },
        { id: 10, name: 'Study Desk & Chair', icon: 'bi-book' }
    ],
    properties: [
        {
            id: 1,
            owner_id: 1,
            name: 'Urban Nest PG',
            city: 'Lucknow',
            address: 'Hazratganj, Near Metro Station, Lucknow',
            price: 7500,
            gender: 'Female',
            rating: 4.5,
            description: 'Modern and secure girls PG with hygienic home-cooked meals, high-speed Wi-Fi, and 24/7 security near Hazratganj market and coaching hubs.',
            image: 'images/properties/property-01-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:00:00Z',
            created_at: '2026-01-16T11:00:00Z',
            amenityIds: [1, 2, 3, 5, 7, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-01-main.jpg', caption: 'Main Building & Entrance' },
                { image_url: 'images/properties/property-01-bedroom.jpg', caption: 'Spacious Bed & Study Desk' },
                { image_url: 'images/properties/property-01-lounge.jpg', caption: 'Common Living Lounge' },
                { image_url: 'images/properties/property-01-dining.jpg', caption: 'Clean Dining Area' }
            ]
        },
        {
            id: 2,
            owner_id: 1,
            name: "Scholar's Residency",
            city: 'Delhi',
            address: 'North Campus, Near Patel Chest, Delhi',
            price: 9000,
            gender: 'Male',
            rating: 4.5,
            description: 'Ideal accommodation for Delhi University students. Offers a quiet study environment, nutritious meals, regular housekeeping, and 5 minutes walk from metro.',
            image: 'images/properties/property-02-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:10:00Z',
            created_at: '2026-01-16T11:10:00Z',
            amenityIds: [1, 2, 3, 6, 7, 10],
            gallery: [
                { image_url: 'images/properties/property-02-main.jpg', caption: 'Exterior View' },
                { image_url: 'images/properties/property-02-bedroom.jpg', caption: 'Student Bedroom with Study Table' },
                { image_url: 'images/properties/property-02-lounge.jpg', caption: 'Quiet Reading Hall' }
            ]
        },
        {
            id: 3,
            owner_id: 1,
            name: 'Campus Comfort PG',
            city: 'Noida',
            address: 'Sector 62, Near IT Park & Colleges, Noida',
            price: 8000,
            gender: 'Unisex',
            rating: 4.3,
            description: 'Spacious co-living space with fully furnished rooms, power backup, high-speed internet, and dedicated study zones for students and interns.',
            image: 'images/properties/property-03-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:20:00Z',
            created_at: '2026-01-16T11:20:00Z',
            amenityIds: [1, 2, 4, 6, 8, 10],
            gallery: [
                { image_url: 'images/properties/property-03-main.jpg', caption: 'Building Facade' },
                { image_url: 'images/properties/property-03-bedroom.jpg', caption: 'Comfortable AC Bedroom' },
                { image_url: 'images/properties/property-03-dining.jpg', caption: 'Cafeteria' }
            ]
        },
        {
            id: 4,
            owner_id: 1,
            name: 'Green View Luxury PG',
            city: 'Bangalore',
            address: '5th Block, Koramangala, Bangalore',
            price: 12500,
            gender: 'Unisex',
            rating: 4.8,
            description: 'Premium student and tech intern living with ergonomic furniture, recreation area, chef-curated meals, and high-speed Wi-Fi in the heart of Koramangala.',
            image: 'images/properties/property-04-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:30:00Z',
            created_at: '2026-01-16T11:30:00Z',
            amenityIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-04-main.jpg', caption: 'Modern Premium Complex' },
                { image_url: 'images/properties/property-04-bedroom.jpg', caption: 'Designer Studio Room' },
                { image_url: 'images/properties/property-04-lounge.jpg', caption: 'Recreation & Gaming Zone' },
                { image_url: 'images/properties/property-04-dining.jpg', caption: 'Buffet Dining Space' }
            ]
        },
        {
            id: 5,
            owner_id: 1,
            name: 'City Stay Living',
            city: 'Pune',
            address: 'Paud Road, Near MIT College, Kothrud, Pune',
            price: 7000,
            gender: 'Female',
            rating: 4.4,
            description: 'Affordable, secure girls PG near major colleges with clean rooms, laundry facility, biometric access, CCTV coverage, and 3-time meals.',
            image: 'images/properties/property-05-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:40:00Z',
            created_at: '2026-01-16T11:40:00Z',
            amenityIds: [1, 2, 3, 5, 7, 9],
            gallery: [
                { image_url: 'images/properties/property-05-main.jpg', caption: 'Girls Residence Front View' },
                { image_url: 'images/properties/property-05-bedroom.jpg', caption: 'Clean Double Sharing Bedroom' },
                { image_url: 'images/properties/property-05-dining.jpg', caption: 'Dining Hall' }
            ]
        },
        {
            id: 6,
            owner_id: 1,
            name: 'Royal Palms Student Home',
            city: 'Hyderabad',
            address: 'Telecom Nagar, Gachibowli, Hyderabad',
            price: 8500,
            gender: 'Male',
            rating: 4.5,
            description: 'Modern boys PG situated close to universities and tech companies. Offers AC rooms, daily housekeeping, Wi-Fi, and healthy meal options.',
            image: 'images/properties/property-06-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T11:50:00Z',
            created_at: '2026-01-16T11:50:00Z',
            amenityIds: [1, 2, 4, 5, 7, 8, 9],
            gallery: [
                { image_url: 'images/properties/property-06-main.jpg', caption: 'Main Entrance' },
                { image_url: 'images/properties/property-06-bedroom.jpg', caption: 'Furnished Air-conditioned Room' },
                { image_url: 'images/properties/property-06-lounge.jpg', caption: 'TV and Lounge Space' }
            ]
        },
        {
            id: 7,
            owner_id: 1,
            name: 'Sunshine Girls Hostel',
            city: 'Lucknow',
            address: 'Vipul Khand, Gomti Nagar, Lucknow',
            price: 6800,
            gender: 'Female',
            rating: 4.2,
            description: 'Safe and friendly environment for female students and working professionals. Offers delicious home food, study tables, and biometric access security.',
            image: 'images/properties/property-07-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:00:00Z',
            created_at: '2026-01-16T12:00:00Z',
            amenityIds: [1, 2, 5, 7, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-07-main.jpg', caption: 'Hostel Building' },
                { image_url: 'images/properties/property-07-bedroom.jpg', caption: 'Cozy Bedroom with Wardrobe' },
                { image_url: 'images/properties/property-07-dining.jpg', caption: 'Mess Area' }
            ]
        },
        {
            id: 8,
            owner_id: 1,
            name: 'Elite Student Haven',
            city: 'Delhi',
            address: 'Satya Niketan, South Campus, Delhi',
            price: 11000,
            gender: 'Female',
            rating: 4.7,
            description: 'Designer boutique PG located right opposite South Campus colleges. Includes attached washrooms, study desks, AC, and round-the-clock warden support.',
            image: 'images/properties/property-08-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:10:00Z',
            created_at: '2026-01-16T12:10:00Z',
            amenityIds: [1, 2, 3, 4, 5, 6, 7, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-08-main.jpg', caption: 'Boutique Residence Front' },
                { image_url: 'images/properties/property-08-bedroom.jpg', caption: 'Premium Room with Attached Bath' },
                { image_url: 'images/properties/property-08-lounge.jpg', caption: 'Rooftop Sitout Area' }
            ]
        },
        {
            id: 9,
            owner_id: 1,
            name: 'Horizon Boys PG',
            city: 'Noida',
            address: 'Knowledge Park III, Greater Noida',
            price: 6500,
            gender: 'Male',
            rating: 4.1,
            description: 'Budget-friendly boys PG designed for engineering and management students. Includes mess, Wi-Fi, parking, and 24/7 power backup.',
            image: 'images/properties/property-09-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:20:00Z',
            created_at: '2026-01-16T12:20:00Z',
            amenityIds: [1, 2, 6, 8, 10],
            gallery: [
                { image_url: 'images/properties/property-09-main.jpg', caption: 'Campus Hostel Building' },
                { image_url: 'images/properties/property-09-bedroom.jpg', caption: 'Twin Sharing Student Room' },
                { image_url: 'images/properties/property-09-dining.jpg', caption: 'Student Mess' }
            ]
        },
        {
            id: 10,
            owner_id: 1,
            name: 'Silicon Oasis Living',
            city: 'Bangalore',
            address: 'Sector 2, HSR Layout, Bangalore',
            price: 14000,
            gender: 'Unisex',
            rating: 4.9,
            description: 'Top-tier accommodation featuring private balconies, high-speed fiber internet, housekeeping, air conditioning, and quiet study lounges.',
            image: 'images/properties/property-10-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:30:00Z',
            created_at: '2026-01-16T12:30:00Z',
            amenityIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-10-main.jpg', caption: 'Silicon Living View' },
                { image_url: 'images/properties/property-10-bedroom.jpg', caption: 'Balcony Bedroom' },
                { image_url: 'images/properties/property-10-lounge.jpg', caption: 'Community Lounge' }
            ]
        },
        {
            id: 11,
            owner_id: 1,
            name: 'Oxford House PG',
            city: 'Pune',
            address: 'Viman Nagar, Near Symbiosis Campus, Pune',
            price: 9500,
            gender: 'Male',
            rating: 4.5,
            description: 'Comfortable student stay within walking distance from college campuses. Includes hygienic food, washing machines, and high-speed Wi-Fi.',
            image: 'images/properties/property-11-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:40:00Z',
            created_at: '2026-01-16T12:40:00Z',
            amenityIds: [1, 2, 3, 4, 5, 8, 9],
            gallery: [
                { image_url: 'images/properties/property-11-main.jpg', caption: 'Oxford House Campus View' },
                { image_url: 'images/properties/property-11-bedroom.jpg', caption: 'Well-lit Student Room' }
            ]
        },
        {
            id: 12,
            owner_id: 1,
            name: 'Cyber View PG',
            city: 'Hyderabad',
            address: 'Madhapur, Near HITEC City, Hyderabad',
            price: 10000,
            gender: 'Unisex',
            rating: 4.6,
            description: 'Contemporary co-living space with modern amenities, round-the-clock security, cafeteria, high-speed internet, and power backup.',
            image: 'images/properties/property-12-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T12:50:00Z',
            created_at: '2026-01-16T12:50:00Z',
            amenityIds: [1, 2, 3, 4, 5, 6, 7, 9],
            gallery: [
                { image_url: 'images/properties/property-12-main.jpg', caption: 'Cyber View Tech Living' },
                { image_url: 'images/properties/property-12-bedroom.jpg', caption: 'Modern Furnished Room' },
                { image_url: 'images/properties/property-12-dining.jpg', caption: 'Dining Hall' }
            ]
        },
        {
            id: 13,
            owner_id: 1,
            name: 'Blossom Co-Living',
            city: 'Delhi',
            address: 'Laxmi Nagar, Near Metro Station, Delhi',
            price: 6000,
            gender: 'Female',
            rating: 4.0,
            description: 'Economical girls PG with essential amenities, home-like environment, purified drinking water, and CCTV surveillance for coaching students.',
            image: 'images/properties/property-13-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T13:00:00Z',
            created_at: '2026-01-16T13:00:00Z',
            amenityIds: [1, 2, 5, 7, 9],
            gallery: [
                { image_url: 'images/properties/property-13-main.jpg', caption: 'Blossom PG Entrance' },
                { image_url: 'images/properties/property-13-bedroom.jpg', caption: 'Triple Sharing Economical Room' }
            ]
        },
        {
            id: 14,
            owner_id: 1,
            name: 'Serene Heights PG',
            city: 'Bangalore',
            address: 'Phase 1, Electronic City, Bangalore',
            price: 8200,
            gender: 'Male',
            rating: 4.3,
            description: 'Peaceful stay for students and interns. Features spacious double and triple sharing rooms with daily cleaning service and mess.',
            image: 'images/properties/property-14-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T13:10:00Z',
            created_at: '2026-01-16T13:10:00Z',
            amenityIds: [1, 2, 3, 6, 7, 8],
            gallery: [
                { image_url: 'images/properties/property-14-main.jpg', caption: 'Serene Heights Exterior' },
                { image_url: 'images/properties/property-14-bedroom.jpg', caption: 'Double Sharing Room' }
            ]
        },
        {
            id: 15,
            owner_id: 1,
            name: 'Metro Nest PG',
            city: 'Noida',
            address: 'Sector 18, Near Atta Market, Noida',
            price: 9200,
            gender: 'Unisex',
            rating: 4.4,
            description: 'Central location with quick metro access, air-conditioned rooms, healthy meal plans, biometric entry, and regular housekeeping.',
            image: 'images/properties/property-15-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T13:20:00Z',
            created_at: '2026-01-16T13:20:00Z',
            amenityIds: [1, 2, 4, 5, 6, 7, 9],
            gallery: [
                { image_url: 'images/properties/property-15-main.jpg', caption: 'Metro Nest Building' },
                { image_url: 'images/properties/property-15-bedroom.jpg', caption: 'AC Bedroom with Storage' }
            ]
        },
        {
            id: 16,
            owner_id: 1,
            name: 'Lakeview Residency',
            city: 'Hyderabad',
            address: 'Kondapur, Near Botanical Garden, Hyderabad',
            price: 7800,
            gender: 'Female',
            rating: 4.5,
            description: 'Scenic and peaceful girls PG near educational institutions. Includes delicious South and North Indian meals, Wi-Fi, and power backup.',
            image: 'images/properties/property-16-main.jpg',
            status: 'approved',
            submitted_at: '2026-01-16T13:30:00Z',
            created_at: '2026-01-16T13:30:00Z',
            amenityIds: [1, 2, 3, 5, 6, 9, 10],
            gallery: [
                { image_url: 'images/properties/property-16-main.jpg', caption: 'Lakeview Building View' },
                { image_url: 'images/properties/property-16-bedroom.jpg', caption: 'Room with Garden View' }
            ]
        }
    ],
    interested: [
        { user_id: 1, property_id: 1, created_at: '2026-01-17T09:00:00Z' },
        { user_id: 1, property_id: 4, created_at: '2026-01-17T09:05:00Z' }
    ],
    citiesMeta: [
        { name: 'Lucknow', image: 'images/cities/lucknow.jpg', localities: 'Gomti Nagar • Hazratganj • Aliganj' },
        { name: 'Delhi', image: 'images/cities/delhi.jpg', localities: 'North Campus • South Campus • DU' },
        { name: 'Noida', image: 'images/cities/noida.jpg', localities: 'Sector 62 • Knowledge Park • Sector 18' },
        { name: 'Bangalore', image: 'images/cities/bangalore.jpg', localities: 'Koramangala • HSR Layout • E-City' },
        { name: 'Pune', image: 'images/cities/pune.jpg', localities: 'Kothrud • Viman Nagar • Symbiosis' },
        { name: 'Hyderabad', image: 'images/cities/hyderabad.jpg', localities: 'Gachibowli • Madhapur • HITEC City' }
    ]
};
