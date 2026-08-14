export const SITE_TITLE =
  import.meta.env.PUBLIC_SITE_TITLE ||
  "Yayasan Panti Sajadah — Mencetak Generasi Qur'ani Mandiri Digital";

export const SITE_DESCRIPTION =
  import.meta.env.PUBLIC_SITE_DESCRIPTION ||
  "Yayasan Sadaqah Jariyah Dambaan Ummah mengelola Panti Asuhan Sajadah di Bantul, DIY. Program Tahfidz Al-Qur'an dan Pondok IT/Digital untuk yatim dhuafa.";

export const SITE_URL =
  import.meta.env.PUBLIC_SITE_URL || 'https://sajadah.or.id';

export const NAV_ITEMS = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Program', href: '/program' },
  { label: 'Berita', href: '/berita' },
  { label: 'Kontak', href: '/kontak' },
] as const;

export const DONASI_URL = '/donasi';

export const CONTACT = {
  phone: import.meta.env.PUBLIC_CONTACT_PHONE || '083146452122',
  phoneIntl: import.meta.env.PUBLIC_CONTACT_PHONE_INTL || '6283146452122',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || 'info@sajadah.or.id',
  address:
    import.meta.env.PUBLIC_CONTACT_ADDRESS ||
    'Karanggayam, Bantulkarang, Ringinharjo, Bantul, DIY 55712',
  whatsapp:
    import.meta.env.PUBLIC_WHATSAPP_URL || 'https://wa.me/6283146452122',
  maps:
    import.meta.env.PUBLIC_MAPS_URL ||
    'https://maps.app.goo.gl/tpm65Epe52MBSacA6',
};

export const SOCIALS = {
  instagram:
    import.meta.env.PUBLIC_INSTAGRAM_URL ||
    'https://instagram.com/panti.sajadah',
  facebook:
    import.meta.env.PUBLIC_FACEBOOK_URL ||
    'https://facebook.com/pantisajadah',
  youtube:
    import.meta.env.PUBLIC_YOUTUBE_URL || 'https://youtube.com/@pantisajadah',
  tiktok:
    import.meta.env.PUBLIC_TIKTOK_URL || 'https://tiktok.com/@panti.sajadah',
  linkedin:
    import.meta.env.PUBLIC_LINKEDIN_URL ||
    'https://linkedin.com/company/panti-sajadah',
};

export const LEGAL = {
  akta: import.meta.env.PUBLIC_LEGAL_AKTA || 'No. 01 (06 Februari 2025)',
  sk:
    import.meta.env.PUBLIC_LEGAL_SK ||
    'No. AHU-0001844.AH.01.04.Tahun 2025',
  notaris:
    import.meta.env.PUBLIC_LEGAL_NOTARIS ||
    'Notaris Fadhli Ilhami Utama, S.H., M.Kn.',
};
