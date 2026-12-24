export const up = async (db: any) => {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS admin_profiles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      full_name TEXT,
      role TEXT DEFAULT 'admin' NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS services (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      short_description TEXT,
      intro TEXT,
      scope TEXT[],
      benefits TEXT[],
      process JSONB DEFAULT '[]',
      faqs JSONB DEFAULT '[]',
      whatsapp_message TEXT,
      icon TEXT DEFAULT 'zap',
      note TEXT,
      is_published BOOLEAN DEFAULT true,
      display_order INTEGER DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS projects (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      location TEXT,
      description TEXT,
      scope_of_work TEXT,
      capacity TEXT,
      completion_year TEXT,
      cover_image TEXT,
      is_featured BOOLEAN DEFAULT false,
      is_published BOOLEAN DEFAULT true,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS project_images (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
      image_path TEXT NOT NULL,
      alt_text TEXT,
      caption TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      company_name TEXT,
      service_category TEXT,
      project_location TEXT,
      project_type TEXT,
      required_capacity TEXT,
      preferred_contact TEXT,
      message TEXT,
      status TEXT DEFAULT 'new',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS enquiry_notes (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      enquiry_id UUID REFERENCES enquiries(id) ON DELETE CASCADE,
      admin_id UUID REFERENCES admin_profiles(id),
      note TEXT NOT NULL,
      is_private BOOLEAN DEFAULT true,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS company_settings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      key TEXT UNIQUE NOT NULL,
      value TEXT NOT NULL,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      company TEXT,
      text TEXT NOT NULL,
      rating INTEGER,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS documents (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT,
      path TEXT,
      type TEXT,
      uploaded_by UUID REFERENCES admin_profiles(id),
      is_private BOOLEAN DEFAULT true,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );
  `)
}

export const down = async (db: any) => {
  await db.exec(`
    DROP TABLE IF EXISTS documents;
    DROP TABLE IF EXISTS faqs;
    DROP TABLE IF EXISTS testimonials;
    DROP TABLE IF EXISTS company_settings;
    DROP TABLE IF EXISTS enquiry_notes;
    DROP TABLE IF EXISTS enquiries;
    DROP TABLE IF EXISTS project_images;
    DROP TABLE IF EXISTS projects;
    DROP TABLE IF EXISTS services;
    DROP TABLE IF EXISTS admin_profiles;
  `)
}