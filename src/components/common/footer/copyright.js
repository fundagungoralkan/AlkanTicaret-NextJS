import { useTranslations } from 'next-intl';
import React from 'react'

const Copyright = () => {
    const t = useTranslations("home");
  return (
    <div className='copyright'>
      <h6>{t("copyright_title")}</h6>
      <p>{t("copyright_text")}</p>
    </div>
  )
}

export default Copyright
