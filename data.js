// Comprehensive iPhone data from iPhone 12 to 17 Pro Max
const iPhoneData = [
    // iPhone 12 Series
    {
        id: "iphone-12",
        name: "iPhone 12",
        series: "12",
        releaseYear: "2020",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2532 x 1170 pixels",
            ppi: "460 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A14 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth",
            features: "Night mode, Deep Fusion, Smart HDR 3, 4K Dolby Vision HDR recording"
        },
        storage: ["64GB", "128GB", "256GB"],
        battery: "Up to 17 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "146.7 x 71.5 x 7.4 mm",
        weight: "164g",
        colors: ["Black", "White", "Blue", "Green", "Purple", "Red"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-12-mini",
        name: "iPhone 12 Mini",
        series: "12",
        releaseYear: "2020",
        display: {
            size: "5.4 inches",
            type: "Super Retina XDR OLED",
            resolution: "2340 x 1080 pixels",
            ppi: "476 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A14 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth",
            features: "Night mode, Deep Fusion, Smart HDR 3, 4K Dolby Vision HDR recording"
        },
        storage: ["64GB", "128GB", "256GB"],
        battery: "Up to 15 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "131.5 x 64.2 x 7.4 mm",
        weight: "135g",
        colors: ["Black", "White", "Blue", "Green", "Purple", "Red"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-12-pro",
        name: "iPhone 12 Pro",
        series: "12",
        releaseYear: "2020",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2532 x 1170 pixels",
            ppi: "460 ppi",
            features: "HDR Display, True Tone, ProMotion (60Hz)"
        },
        chip: {
            processor: "A14 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple 12MP (Wide, Ultra Wide, Telephoto)",
            front: "12MP TrueDepth",
            features: "LiDAR Scanner, Night mode portraits, Apple ProRAW, 4K Dolby Vision HDR"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 17 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "146.7 x 71.5 x 7.4 mm",
        weight: "189g",
        colors: ["Silver", "Graphite", "Gold", "Pacific Blue"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-12-pro-max",
        name: "iPhone 12 Pro Max",
        series: "12",
        releaseYear: "2020",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2778 x 1284 pixels",
            ppi: "458 ppi",
            features: "HDR Display, True Tone, ProMotion (60Hz)"
        },
        chip: {
            processor: "A14 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple 12MP (Wide, Ultra Wide, Telephoto)",
            front: "12MP TrueDepth",
            features: "LiDAR Scanner, Sensor-shift OIS, Night mode portraits, Apple ProRAW, 4K Dolby Vision HDR"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 20 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "160.8 x 78.1 x 7.4 mm",
        weight: "228g",
        colors: ["Silver", "Graphite", "Gold", "Pacific Blue"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },

    // iPhone 13 Series
    {
        id: "iphone-13",
        name: "iPhone 13",
        series: "13",
        releaseYear: "2021",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2532 x 1170 pixels",
            ppi: "460 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth",
            features: "Sensor-shift OIS, Photographic Styles, Cinematic mode, Smart HDR 4"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 19 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "146.7 x 71.5 x 7.65 mm",
        weight: "174g",
        colors: ["Starlight", "Midnight", "Blue", "Pink", "Red", "Green"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-13-mini",
        name: "iPhone 13 Mini",
        series: "13",
        releaseYear: "2021",
        display: {
            size: "5.4 inches",
            type: "Super Retina XDR OLED",
            resolution: "2340 x 1080 pixels",
            ppi: "476 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "4-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth",
            features: "Sensor-shift OIS, Photographic Styles, Cinematic mode, Smart HDR 4"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 17 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "131.5 x 64.2 x 7.65 mm",
        weight: "141g",
        colors: ["Starlight", "Midnight", "Blue", "Pink", "Red", "Green"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-13-pro",
        name: "iPhone 13 Pro",
        series: "13",
        releaseYear: "2021",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2532 x 1170 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, HDR Display, True Tone"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple 12MP (Wide, Ultra Wide, Telephoto)",
            front: "12MP TrueDepth",
            features: "LiDAR Scanner, 3x optical zoom, Macro photography, ProRes video, Cinematic mode"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 22 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "146.7 x 71.5 x 7.65 mm",
        weight: "204g",
        colors: ["Silver", "Graphite", "Gold", "Sierra Blue", "Alpine Green"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-13-pro-max",
        name: "iPhone 13 Pro Max",
        series: "13",
        releaseYear: "2021",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2778 x 1284 pixels",
            ppi: "458 ppi",
            features: "ProMotion 120Hz, HDR Display, True Tone"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple 12MP (Wide, Ultra Wide, Telephoto)",
            front: "12MP TrueDepth",
            features: "LiDAR Scanner, 3x optical zoom, Macro photography, ProRes video, Cinematic mode"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 28 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.0",
        dimensions: "160.8 x 78.1 x 7.65 mm",
        weight: "240g",
        colors: ["Silver", "Graphite", "Gold", "Sierra Blue", "Alpine Green"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },

    // iPhone 14 Series
    {
        id: "iphone-14",
        name: "iPhone 14",
        series: "14",
        releaseYear: "2022",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2532 x 1170 pixels",
            ppi: "460 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, Action mode, Cinematic mode, Smart HDR 4"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 20 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, Emergency SOS via satellite",
        dimensions: "146.7 x 71.5 x 7.80 mm",
        weight: "172g",
        colors: ["Midnight", "Starlight", "Blue", "Purple", "Red", "Yellow"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-14-plus",
        name: "iPhone 14 Plus",
        series: "14",
        releaseYear: "2022",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2778 x 1284 pixels",
            ppi: "458 ppi",
            features: "HDR Display, True Tone, Haptic Touch"
        },
        chip: {
            processor: "A15 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual 12MP (Wide, Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, Action mode, Cinematic mode, Smart HDR 4"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 26 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, Emergency SOS via satellite",
        dimensions: "160.8 x 78.1 x 7.80 mm",
        weight: "203g",
        colors: ["Midnight", "Starlight", "Blue", "Purple", "Red", "Yellow"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-14-pro",
        name: "iPhone 14 Pro",
        series: "14",
        releaseYear: "2022",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2556 x 1179 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island, HDR Display"
        },
        chip: {
            processor: "A16 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Wide, 12MP Ultra Wide, 12MP Telephoto)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 3x optical zoom, Photonic Engine, ProRAW, ProRes video, Action mode"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 23 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, Emergency SOS via satellite",
        dimensions: "147.5 x 71.5 x 7.85 mm",
        weight: "206g",
        colors: ["Space Black", "Silver", "Gold", "Deep Purple"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-14-pro-max",
        name: "iPhone 14 Pro Max",
        series: "14",
        releaseYear: "2022",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2796 x 1290 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island, HDR Display"
        },
        chip: {
            processor: "A16 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Wide, 12MP Ultra Wide, 12MP Telephoto)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 3x optical zoom, Photonic Engine, ProRAW, ProRes video, Action mode"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 29 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, Emergency SOS via satellite",
        dimensions: "160.7 x 77.6 x 7.85 mm",
        weight: "240g",
        colors: ["Space Black", "Silver", "Gold", "Deep Purple"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },

    // iPhone 15 Series
    {
        id: "iphone-15",
        name: "iPhone 15",
        series: "15",
        releaseYear: "2023",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2556 x 1179 pixels",
            ppi: "460 ppi",
            features: "Dynamic Island, HDR Display, True Tone"
        },
        chip: {
            processor: "A16 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual camera (48MP Wide, 12MP Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, 2x Telephoto, Smart HDR 5, Portrait mode with Focus and Depth Control"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 20 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, USB-C, Emergency SOS via satellite",
        dimensions: "147.6 x 71.6 x 7.80 mm",
        weight: "171g",
        colors: ["Black", "Blue", "Green", "Yellow", "Pink"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-15-plus",
        name: "iPhone 15 Plus",
        series: "15",
        releaseYear: "2023",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2796 x 1290 pixels",
            ppi: "460 ppi",
            features: "Dynamic Island, HDR Display, True Tone"
        },
        chip: {
            processor: "A16 Bionic",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual camera (48MP Wide, 12MP Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, 2x Telephoto, Smart HDR 5, Portrait mode with Focus and Depth Control"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 26 hours video playback",
        connectivity: "5G, WiFi 6, Bluetooth 5.3, USB-C, Emergency SOS via satellite",
        dimensions: "160.9 x 77.8 x 7.80 mm",
        weight: "201g",
        colors: ["Black", "Blue", "Green", "Yellow", "Pink"],
        waterResistance: "IP68 (6 meters for 30 minutes)"
    },
    {
        id: "iphone-15-pro",
        name: "iPhone 15 Pro",
        series: "15",
        releaseYear: "2023",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2556 x 1179 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island"
        },
        chip: {
            processor: "A17 Pro",
            cpu: "6-core CPU",
            gpu: "6-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Wide, 12MP Ultra Wide, 12MP Telephoto)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 3x optical zoom, Photonic Engine, ProRAW, ProRes video, Action mode, Spatial video"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 23 hours video playback",
        connectivity: "5G, WiFi 6E, Bluetooth 5.3, USB-C (USB 3), Emergency SOS via satellite",
        dimensions: "146.6 x 70.6 x 8.25 mm",
        weight: "187g",
        colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Titanium design, Action button"
    },
    {
        id: "iphone-15-pro-max",
        name: "iPhone 15 Pro Max",
        series: "15",
        releaseYear: "2023",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2796 x 1290 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island"
        },
        chip: {
            processor: "A17 Pro",
            cpu: "6-core CPU",
            gpu: "6-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Wide, 12MP Ultra Wide, 12MP Telephoto)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 5x optical zoom, Photonic Engine, ProRAW, ProRes video, Tetraprism design, Spatial video"
        },
        storage: ["256GB", "512GB", "1TB"],
        battery: "Up to 29 hours video playback",
        connectivity: "5G, WiFi 6E, Bluetooth 5.3, USB-C (USB 3), Emergency SOS via satellite",
        dimensions: "159.9 x 76.7 x 8.25 mm",
        weight: "221g",
        colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Titanium design, Action button"
    },

    // iPhone 16 Series
    {
        id: "iphone-16",
        name: "iPhone 16",
        series: "16",
        releaseYear: "2024",
        display: {
            size: "6.1 inches",
            type: "Super Retina XDR OLED",
            resolution: "2556 x 1179 pixels",
            ppi: "460 ppi",
            features: "Dynamic Island, HDR Display, True Tone"
        },
        chip: {
            processor: "A18",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual camera (48MP Fusion Wide, 12MP Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, 2x Telephoto, Spatial photos, Smart HDR 5, Next-gen portraits"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 22 hours video playback",
        connectivity: "5G, WiFi 6E, Bluetooth 5.3, USB-C, Emergency SOS via satellite",
        dimensions: "147.6 x 71.6 x 7.80 mm",
        weight: "170g",
        colors: ["Black", "White", "Pink", "Teal", "Ultramarine"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Camera Control button, Apple Intelligence"
    },
    {
        id: "iphone-16-plus",
        name: "iPhone 16 Plus",
        series: "16",
        releaseYear: "2024",
        display: {
            size: "6.7 inches",
            type: "Super Retina XDR OLED",
            resolution: "2796 x 1290 pixels",
            ppi: "460 ppi",
            features: "Dynamic Island, HDR Display, True Tone"
        },
        chip: {
            processor: "A18",
            cpu: "6-core CPU",
            gpu: "5-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Dual camera (48MP Fusion Wide, 12MP Ultra Wide)",
            front: "12MP TrueDepth with Autofocus",
            features: "Photonic Engine, 2x Telephoto, Spatial photos, Smart HDR 5, Next-gen portraits"
        },
        storage: ["128GB", "256GB", "512GB"],
        battery: "Up to 27 hours video playback",
        connectivity: "5G, WiFi 6E, Bluetooth 5.3, USB-C, Emergency SOS via satellite",
        dimensions: "160.9 x 77.8 x 7.80 mm",
        weight: "199g",
        colors: ["Black", "White", "Pink", "Teal", "Ultramarine"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Camera Control button, Apple Intelligence"
    },
    {
        id: "iphone-16-pro",
        name: "iPhone 16 Pro",
        series: "16",
        releaseYear: "2024",
        display: {
            size: "6.3 inches",
            type: "Super Retina XDR OLED",
            resolution: "2622 x 1206 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island"
        },
        chip: {
            processor: "A18 Pro",
            cpu: "6-core CPU",
            gpu: "6-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Fusion Wide, 48MP Ultra Wide, 12MP Telephoto 5x)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 5x optical zoom, Photonic Engine, ProRAW, ProRes video, 4K 120fps, Spatial video"
        },
        storage: ["128GB", "256GB", "512GB", "1TB"],
        battery: "Up to 27 hours video playback",
        connectivity: "5G, WiFi 7, Bluetooth 5.3, USB-C (USB 3), Emergency SOS via satellite",
        dimensions: "149.6 x 71.5 x 8.25 mm",
        weight: "199g",
        colors: ["Black Titanium", "Natural Titanium", "White Titanium", "Desert Titanium"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Titanium design, Action button, Camera Control button, Apple Intelligence"
    },
    {
        id: "iphone-16-pro-max",
        name: "iPhone 16 Pro Max",
        series: "16",
        releaseYear: "2024",
        display: {
            size: "6.9 inches",
            type: "Super Retina XDR OLED",
            resolution: "2868 x 1320 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island"
        },
        chip: {
            processor: "A18 Pro",
            cpu: "6-core CPU",
            gpu: "6-core GPU",
            neuralEngine: "16-core Neural Engine"
        },
        camera: {
            rear: "Triple camera (48MP Fusion Wide, 48MP Ultra Wide, 12MP Telephoto 5x)",
            front: "12MP TrueDepth with Autofocus",
            features: "LiDAR Scanner, 5x optical zoom, Photonic Engine, ProRAW, ProRes video, 4K 120fps, Spatial video"
        },
        storage: ["256GB", "512GB", "1TB"],
        battery: "Up to 33 hours video playback",
        connectivity: "5G, WiFi 7, Bluetooth 5.3, USB-C (USB 3), Emergency SOS via satellite",
        dimensions: "163.0 x 77.6 x 8.25 mm",
        weight: "227g",
        colors: ["Black Titanium", "Natural Titanium", "White Titanium", "Desert Titanium"],
        waterResistance: "IP68 (6 meters for 30 minutes)",
        specialFeatures: "Titanium design, Action button, Camera Control button, Apple Intelligence"
    },

    // iPhone 17 Series (Projected/Expected)
    {
        id: "iphone-17-pro-max",
        name: "iPhone 17 Pro Max",
        series: "17",
        releaseYear: "2025 (Expected)",
        display: {
            size: "6.9 inches",
            type: "Super Retina XDR OLED",
            resolution: "2868 x 1320 pixels",
            ppi: "460 ppi",
            features: "ProMotion 120Hz, Always-On display, Dynamic Island, LTPO"
        },
        chip: {
            processor: "A19 Pro (Expected)",
            cpu: "6-core CPU",
            gpu: "6-core GPU",
            neuralEngine: "Next-gen Neural Engine"
        },
        camera: {
            rear: "Advanced Triple camera system (Expected 48MP+ sensors)",
            front: "Enhanced TrueDepth camera",
            features: "Expected: Enhanced computational photography, improved low-light performance, advanced video capabilities"
        },
        storage: ["256GB", "512GB", "1TB", "2TB (Rumored)"],
        battery: "Expected: 33+ hours video playback",
        connectivity: "5G, WiFi 7, Bluetooth 5.4 (Expected), USB-C (USB 4), Satellite communication",
        dimensions: "Expected similar to iPhone 16 Pro Max",
        weight: "Expected ~225-230g",
        colors: ["Expected new titanium finishes"],
        waterResistance: "IP68 or better",
        specialFeatures: "Expected: Enhanced Apple Intelligence, improved thermal management, next-gen display technology"
    }
];

// Inbuilt iOS Apps (Common across all models)
const inbuiltApps = [
    "Phone", "Messages", "FaceTime", "Mail", "Safari",
    "Music", "Wallet", "Maps", "Calendar", "Photos",
    "Camera", "Weather", "Clock", "Reminders", "Notes",
    "TV", "News", "Stocks", "Books", "App Store",
    "Podcasts", "Health", "Settings", "Find My", "Contacts",
    "Calculator", "Compass", "Measure", "Voice Memos", "Files",
    "Shortcuts", "Translate", "Magnifier", "Home", "Tips",
    "Watch (if paired)", "Fitness", "Journal (iOS 17+)", "Freeform"
];
