import { RiTwitterXFill } from "react-icons/ri";
import { BiLogoFacebook } from "react-icons/bi";
import { FaLinkedinIn, FaPhoneVolume, FaHeadphonesSimple } from "react-icons/fa6";
import { FaAddressBook, FaEnvelope,  FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


export const appConfig = {
  project: {
    name: "Alkan Dış Ticaret",
    slogan: "En iyi fiyat ve en kaliteli hizmet",
    description:
      "Alkan Dış Ticaret A.Ş elektronik komponent temini yapmakta olup, dünyada askeri ve endüstriyel alanda faaliyet gösteren 2000 in üzerindeki üretici firmanın ürünlerini siz değerli sektör kullanıcılarına depo teslim temin edebilmektedir.",
  },
  contact: {
    info: {
      phone1: {
        value: "+90(312) 219 81 57",
        icon: FaPhoneVolume,
        link: "tel:+903122198157",
      },
      fax: {
        value: "+90(312) 219 75 03",
        icon: FaHeadphonesSimple,
        link: "tel:+13128183575",
      },
      email: {
        value: "info@Alkandisticaret.com.tr",
        icon: MdEmail,
        link: "mailto:info@Alkandisticaret.com.tr",
      },
      address: {
        value:
          "Mustafa Kemal Mah, 2141.Cadde Akay Plaza No:22/11, Çankaya, Ankara",
        icon: FaAddressBook,
        link: "https://maps.app.goo.gl/Hk8Bp19KnZohvw6R9",
      },
    },
    website: "http://alkandisticaret.com.tr",
    map: {
      embed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.1604732105684!2d32.76918027648861!3d39.915424885997204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d3488381fc38eb%3A0xd1f484c2abf400b3!2zQm95cmF6IETEscWfIFRpY2FyZXQ!5e0!3m2!1str!2str!4v1741345156428!5m2!1str!2str",
    },
    socialMedia: {
      twitter: {
        url: "https://x.com/i/flow",
        icon: RiTwitterXFill,
      },
      facebook: {
        url: "https://www.facebook.com/people/",
        icon: BiLogoFacebook,
      },

      linkedin: {
        url: "https://www.linkedin.com/company/",
        icon: FaLinkedinIn,
      },
      email: {
        url: "mailto:info@Alkandisticaret.com.tr",
        icon: FaEnvelope,
      },
      phone: {
        url: "tel:+903122198157",
        icon: FaPhoneAlt,
      },
    },
  },
 
};
