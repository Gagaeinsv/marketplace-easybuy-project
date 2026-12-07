'use client';

import Script from 'next/script';

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim() || '';
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || 'https://eu.i.posthog.com';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || '';
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || '';

export default function AnalyticsScripts() {
  if (!POSTHOG_KEY && !GA_ID && !CLARITY_ID) {
    return null;
  }

  const posthogInitScript = POSTHOG_KEY
    ? `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init(${JSON.stringify(
        POSTHOG_KEY
      )},{api_host:${JSON.stringify(
        POSTHOG_HOST
      )},persistence:'memory',capture_pageview:true,autocapture:true});`
    : '';

  const gaInitScript = GA_ID
    ? `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(
        GA_ID
      )},{anonymize_ip:true});`
    : '';

  const clarityInitScript = CLARITY_ID
    ? `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(
        CLARITY_ID
      )});`
    : '';

  return (
    <>
      {POSTHOG_KEY && (
        <Script id="easybuy-posthog" strategy="afterInteractive">
          {posthogInitScript}
        </Script>
      )}

      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="easybuy-ga4" strategy="afterInteractive">
            {gaInitScript}
          </Script>
        </>
      )}

      {CLARITY_ID && (
        <Script id="easybuy-clarity" strategy="afterInteractive">
          {clarityInitScript}
        </Script>
      )}
    </>
  );
}
