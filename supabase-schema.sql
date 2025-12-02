-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Glassware', 'Chemicals', 'Instruments', 'Plasticware', 'Safety Gear')),
  brand VARCHAR(100) NOT NULL,
  sku VARCHAR(50) UNIQUE NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_name ON products USING gin(to_tsvector('english', name));

-- Insert sample data
INSERT INTO products (name, category, brand, sku, price, description, image_url, in_stock) VALUES
('Borosil Beaker Low Form 250ml', 'Glassware', 'Borosil', 'BOR-0001', 450, 'High quality borosilicate glass beaker with spout and graduation marks', 'https://picsum.photos/id/220/400/400', true),
('Merck Sulfuric Acid 98%', 'Chemicals', 'Merck', 'MER-0001', 2500, 'Analytical grade sulfuric acid for laboratory use', 'https://picsum.photos/id/223/400/400', true),
('Thermo Fisher Digital pH Meter', 'Instruments', 'Thermo Fisher', 'THF-0001', 15000, 'Precision digital pH meter with automatic temperature compensation', 'https://picsum.photos/id/226/400/400', true),
('Eppendorf Centrifuge Tubes 15ml', 'Plasticware', 'Eppendorf', 'EPP-0001', 800, 'Sterile polypropylene centrifuge tubes with secure caps', 'https://picsum.photos/id/229/400/400', true),
('Honeywell Safety Goggles', 'Safety Gear', 'Honeywell', 'HON-0001', 1200, 'Chemical splash protection safety goggles with anti-fog coating', 'https://picsum.photos/id/232/400/400', true),
('Sigma-Aldrich Ethanol Absolute', 'Chemicals', 'Sigma-Aldrich', 'SIG-0001', 3200, 'Anhydrous ethanol for analytical and synthetic applications', 'https://picsum.photos/id/224/400/400', true),
('Riviera Volumetric Flask 100ml', 'Glassware', 'Riviera', 'RIV-0001', 650, 'Class A volumetric flask with certificate of accuracy', 'https://picsum.photos/id/221/400/400', true),
('Borosil Magnetic Stirrer', 'Instruments', 'Borosil', 'BOR-0002', 8500, 'Digital magnetic stirrer with heating function and speed control', 'https://picsum.photos/id/227/400/400', true),
('Merck Pipette Tips 200ul', 'Plasticware', 'Merck', 'MER-0002', 1500, 'Universal pipette tips with low retention surface', 'https://picsum.photos/id/230/400/400', true),
('Thermo Fisher Lab Coat', 'Safety Gear', 'Thermo Fisher', 'THF-0002', 2800, 'Disposable lab coat with elastic cuffs and snap front closure', 'https://picsum.photos/id/233/400/400', true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (optional)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access to all users
CREATE POLICY "Allow read access to products" ON products
    FOR SELECT USING (true);

-- Create policy to allow insert/update/delete for authenticated users (optional)
-- CREATE POLICY "Allow full access to authenticated users" ON products
--     FOR ALL USING (auth.role() = 'authenticated');

-- Create contact inquiries table
CREATE TABLE contact_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create quote requests table
CREATE TABLE quote_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  product_id UUID REFERENCES products(id),
  quantity INTEGER DEFAULT 1,
  message TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'quoted', 'accepted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_contact_inquiries_status ON contact_inquiries(status);
CREATE INDEX idx_contact_inquiries_created_at ON contact_inquiries(created_at);
CREATE INDEX idx_quote_requests_status ON quote_requests(status);
CREATE INDEX idx_quote_requests_product_id ON quote_requests(product_id);

-- Enable RLS
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- Allow insert for all users (forms)
CREATE POLICY "Allow insert contact inquiries" ON contact_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert quote requests" ON quote_requests FOR INSERT WITH CHECK (true);