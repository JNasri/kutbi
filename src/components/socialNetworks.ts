import { FaWhatsapp } from 'react-icons/fa';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaSnapchat, FaTiktok, FaXTwitter } from 'react-icons/fa6';
import { socialUrls, whatsappUrl } from '../contact';

export const socialLabel = { en: 'Social media', ar: 'حسابات التواصل الاجتماعي' };

export const networks = [
  { id: 'twitter', href: socialUrls.twitter, Icon: FaXTwitter, en: 'X (Twitter)', ar: 'إكس (تويتر)' },
  { id: 'linkedin', href: socialUrls.linkedin, Icon: FaLinkedinIn, en: 'LinkedIn', ar: 'لينكدإن' },
  { id: 'facebook', href: socialUrls.facebook, Icon: FaFacebookF, en: 'Facebook', ar: 'فيسبوك' },
  { id: 'instagram', href: socialUrls.instagram, Icon: FaInstagram, en: 'Instagram', ar: 'إنستغرام' },
  { id: 'snapchat', href: socialUrls.snapchat, Icon: FaSnapchat, en: 'Snapchat', ar: 'سناب شات' },
  { id: 'tiktok', href: socialUrls.tiktok, Icon: FaTiktok, en: 'TikTok', ar: 'تيك توك' },
] as const;

export const footerNetworks = [
  { id: 'whatsapp', href: whatsappUrl, Icon: FaWhatsapp, en: 'WhatsApp', ar: 'واتساب' },
  ...networks,
] as const;
