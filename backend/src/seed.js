import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Settings from './models/Settings.js';
import slugify from 'slugify';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pipeindustry';

const sampleCategories = [
  { name: 'PVC Pipes', icon: 'Layers' },
  { name: 'CPVC Pipes', icon: 'Flame' },
  { name: 'HDPE Pipes', icon: 'Waves' },
  { name: 'GI Pipes', icon: 'ShieldCheck' },
  { name: 'Fittings', icon: 'Wrench' },
  { name: 'Valves', icon: 'Gauge' },
];

const sampleProducts = [
  {
    name: '4" PVC Pressure Pipe (Class 4)',
    category: 'PVC Pipes',
    description: 'High-quality PVC pressure pipe conforming to IS 4985. Ideal for water supply lines, irrigation systems, and industrial fluid transport. Lead-free, UV-stabilized compound ensures long service life.',
    usageInfo: 'Suitable for potable water supply, irrigation, bore well, and industrial fluid conveyance. Operating pressure: 4 kg/cm² at 27°C. Max temperature: 45°C.',
    price: 285,
    priceUnit: 'per metre',
    colors: [
      { name: 'Grey', hex: '#8D99AE' },
      { name: 'White', hex: '#F8F9FA' },
    ],
    stockStatus: 'in_stock',
    quantity: 5000,
    specs: { od: '110mm', wall: '3.2mm', length: '6m', standard: 'IS 4985', pressure: '4 kg/cm²' },
    images: ['https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80'],
    model3D: {
      glbUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
      status: 'ready',
      posterUrl: '',
    },
    workingDemoUrl: '',
  },
  {
    name: 'CPVC Hot Water Pipe (SDR 11)',
    category: 'CPVC Pipes',
    description: 'FlowGuard Plus-grade CPVC pipe for hot and cold water plumbing. Withstands 93°C continuous, excellent chemical resistance. Suitable for residential and commercial plumbing.',
    usageInfo: 'Hot & cold water plumbing, solar water heater connections, chemical lines. Operating temp: up to 93°C. Pressure rating: 28 bar at 23°C.',
    price: 420,
    priceUnit: 'per metre',
    colors: [
      { name: 'Light Grey', hex: '#C8CDD3' },
      { name: 'Off White', hex: '#FAF0E6' },
    ],
    stockStatus: 'in_stock',
    quantity: 3200,
    specs: { od: '28mm', sdr: '11', length: '3m', standard: 'ASTM D2846', temp: '93°C' },
    images: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
    model3D: {
      glbUrl: 'https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb',
      status: 'ready',
      posterUrl: '',
    },
    workingDemoUrl: '',
  },
  {
    name: 'HDPE Coil Pipe (PE 100, PN 10)',
    category: 'HDPE Pipes',
    description: 'Black HDPE pipe made from PE 100 resin for superior stress-crack resistance. Coil packaging for easy transportation and jointing. Blue stripe for water identification.',
    usageInfo: 'Underground water supply, bore well connections, drip irrigation, rural water schemes. Butt/electrofusion welding. PN 10 rated.',
    price: 155,
    priceUnit: 'per metre',
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Black/Blue Stripe', hex: '#0B3D91' },
    ],
    stockStatus: 'in_stock',
    quantity: 8000,
    specs: { od: '63mm', rating: 'PN 10', grade: 'PE 100', coilLength: '100m', standard: 'IS 4984' },
    images: ['https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'GI Pipe (Medium Class, 2")',
    category: 'GI Pipes',
    description: 'Hot-dip galvanized iron pipe conforming to IS 1239. ERW manufactured, zinc coated inside and outside for maximum corrosion protection. Plain and threaded ends available.',
    usageInfo: 'Water distribution, fire-fighting lines, structural scaffolding, fencing, handrails. Working pressure: 20 bar. Threaded or plain ends.',
    price: 1850,
    priceUnit: 'per piece (6m)',
    colors: [
      { name: 'Silver Galvanized', hex: '#C0C0C0' },
    ],
    stockStatus: 'in_stock',
    quantity: 1200,
    specs: { nb: '50mm', od: '60.3mm', wall: '3.25mm', length: '6m', standard: 'IS 1239' },
    images: ['https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'PVC 90° Elbow (4")',
    category: 'Fittings',
    description: 'Injection-moulded PVC 90-degree elbow for solvent cement jointing. Precision-machined socket for tight, leak-proof connections. Conforms to IS 7834.',
    usageInfo: 'Direction change in PVC piping for water supply, drainage, and irrigation. Solvent cement joint. Compatible with IS 4985 pipes.',
    price: 65,
    priceUnit: 'per piece',
    colors: [
      { name: 'Grey', hex: '#8D99AE' },
      { name: 'White', hex: '#F8F9FA' },
    ],
    stockStatus: 'in_stock',
    quantity: 15000,
    specs: { size: '110mm', angle: '90°', type: 'Plain Socket', standard: 'IS 7834' },
    images: ['https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'Brass Ball Valve (1")',
    category: 'Valves',
    description: 'Heavy-duty forged brass ball valve with chrome-plated brass ball and PTFE seats. Full-bore design ensures unrestricted flow. Lever handle with locking mechanism.',
    usageInfo: 'On/off isolation in water supply, HVAC, compressed air, and gas lines. Full-bore, bi-directional. Max pressure: 25 bar. Temp range: -20°C to 150°C.',
    price: 380,
    priceUnit: 'per piece',
    colors: [
      { name: 'Brass', hex: '#C77D3A' },
      { name: 'Chrome', hex: '#E8E8E8' },
    ],
    stockStatus: 'in_stock',
    quantity: 4500,
    specs: { size: '25mm (1")', pressure: '25 bar', thread: 'BSP Female', standard: 'IS 14846' },
    images: ['https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80'],
    model3D: {
      glbUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
      status: 'ready',
      posterUrl: '',
    },
    workingDemoUrl: '',
  },
  {
    name: 'PVC Equal Tee (3")',
    category: 'Fittings',
    description: 'PVC equal tee fitting for branch connections in piping networks. Injection-moulded from virgin PVC compound, smooth bore for minimal friction loss.',
    usageInfo: 'Branching in PVC water supply and drainage systems. Solvent cement joint. All three ports are equal diameter.',
    price: 85,
    priceUnit: 'per piece',
    colors: [
      { name: 'Grey', hex: '#8D99AE' },
    ],
    stockStatus: 'sold_out',
    quantity: 0,
    specs: { size: '90mm', type: 'Equal 3-Way', joint: 'Solvent Cement', standard: 'IS 7834' },
    images: ['https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'GI Coupling (1.5")',
    category: 'Fittings',
    description: 'Malleable iron coupling with hot-dip galvanized finish. BS/IS standard threads for perfect compatibility. Used to join two pipe lengths end-to-end.',
    usageInfo: 'Joining GI pipe lengths in water supply, fire-fighting, and structural applications. BSP parallel threads. Band type for extra strength.',
    price: 95,
    priceUnit: 'per piece',
    colors: [
      { name: 'Silver Galvanized', hex: '#C0C0C0' },
    ],
    stockStatus: 'in_stock',
    quantity: 8500,
    specs: { size: '40mm (1.5")', material: 'Malleable Iron', finish: 'Hot-Dip Zinc', standard: 'IS 1879' },
    images: ['https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'CPVC Reducer Coupling (1" × ¾")',
    category: 'Fittings',
    description: 'CPVC reducer coupling for transitioning between pipe sizes in hot/cold water systems. High-temperature resistant, solvent-weldable.',
    usageInfo: 'Size transition in CPVC plumbing. Handles temperatures up to 93°C. Solvent cement joint. NSF/ANSI listed.',
    price: 55,
    priceUnit: 'per piece',
    colors: [
      { name: 'Light Grey', hex: '#C8CDD3' },
    ],
    stockStatus: 'in_stock',
    quantity: 6200,
    specs: { size: '25mm × 20mm', material: 'CPVC SDR 11', standard: 'ASTM D2846' },
    images: ['https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80'],
    model3D: { glbUrl: '', status: 'none', posterUrl: '' },
    workingDemoUrl: '',
  },
  {
    name: 'Butterfly Valve (6", Wafer Type)',
    category: 'Valves',
    description: 'Cast-iron body butterfly valve with EPDM-lined disc and stainless-steel shaft. Wafer type for easy installation between flanges. Lever or gear operated.',
    usageInfo: 'Flow regulation in water treatment, HVAC, fire protection, and industrial process lines. Bi-directional sealing. Pressure: PN 16.',
    price: 2400,
    priceUnit: 'per piece',
    colors: [
      { name: 'Blue', hex: '#2563EB' },
      { name: 'Red', hex: '#DC2626' },
    ],
    stockStatus: 'in_stock',
    quantity: 350,
    specs: { size: '150mm (6")', pressure: 'PN 16', body: 'Cast Iron', shaft: 'SS 304', standard: 'IS 13095' },
    images: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
    model3D: {
      glbUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
      status: 'ready',
      posterUrl: '',
    },
    workingDemoUrl: '',
  },
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB at:', MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    // 1. Seed Admin User
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@jdgraceagency.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log(`Admin user created: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }

    // 2. Seed Default Settings
    const existingSettings = await Settings.findOne();
    if (!existingSettings) {
      await Settings.create({
        whatsappNumber: '91 81446 96539',
        phoneNumber: '+91 81446 96539',
        gmail: 'sales@jdgraceagency.com',
        businessName: 'J.D.Grace Agency',
      });
      console.log('Default company contact settings created.');
    }

    // 3. Seed Categories
    const categoryMap = {};
    for (const cat of sampleCategories) {
      let doc = await Category.findOne({ name: cat.name });
      if (!doc) {
        doc = await Category.create({
          name: cat.name,
          slug: slugify(cat.name, { lower: true, strict: true }),
          icon: cat.icon,
        });
      }
      categoryMap[cat.name] = doc._id;
    }
    console.log(`Synced ${sampleCategories.length} categories.`);

    // 4. Seed Products
    for (const p of sampleProducts) {
      const categoryId = categoryMap[p.category] || p.category;
      const slug = slugify(p.name, { lower: true, strict: true });

      const existingProduct = await Product.findOne({ slug });
      if (!existingProduct) {
        await Product.create({
          ...p,
          slug,
          category: categoryId,
        });
      }
    }
    console.log(`Synced ${sampleProducts.length} sample products with specifications & pricing.`);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

