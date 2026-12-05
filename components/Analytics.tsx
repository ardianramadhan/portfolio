import Script from 'next/script'
import { analytics } from '@/lib/analytics'
import ClickTracker from './ClickTracker'

/** Memuat Google tag (GA4 + Google Ads) dan Meta Pixel hanya jika ID-nya diisi di env. */
export default function Analytics() {
  const { gaId, adsId, metaPixelId } = analytics
  const googleId = gaId || adsId

  return (
    <>
      {googleId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleId}`} strategy="afterInteractive" />
          <Script id="google-tag" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());${
              gaId ? `gtag('config','${gaId}');` : ''
            }${adsId ? `gtag('config','${adsId}');` : ''}`}
          </Script>
        </>
      )}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
      {(googleId || metaPixelId) && <ClickTracker />}
    </>
  )
}
