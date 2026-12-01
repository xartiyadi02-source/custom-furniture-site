// Public identifiers from Google Ads / GA4. No tracking loads until configured and consented.
export const analyticsConfig = {
 googleAdsId: '', // AW-123456789
 googleAdsConversionLabel: '',
 ga4Id: '', // G-XXXXXXXXXX
}
declare global { interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void } }
let initialized=false
export function initializeAnalytics(){
 if(initialized){window.gtag?.('consent','update',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});return}
 const id=analyticsConfig.googleAdsId||analyticsConfig.ga4Id
 if(!id)return
 initialized=true
 window.dataLayer=window.dataLayer||[]
 window.gtag=function(){window.dataLayer.push(arguments)}
 window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'})
 window.gtag('js',new Date())
 if(analyticsConfig.ga4Id)window.gtag('config',analyticsConfig.ga4Id)
 if(analyticsConfig.googleAdsId)window.gtag('config',analyticsConfig.googleAdsId)
 const script=document.createElement('script');script.async=true;script.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;document.head.appendChild(script)
}
export function trackPhoneClick(placement:string){
 let allowed=false;try{allowed=localStorage.getItem('artur-analytics-consent')==='accepted'}catch{}
 if(!allowed)return
 window.dataLayer=window.dataLayer||[]
 window.dataLayer.push({event:'phone_click',placement,phone_number:'+420705912899'})
 window.gtag?.('event','phone_click',{placement,phone_number:'+420705912899',transport_type:'beacon'})
 if(analyticsConfig.googleAdsId&&analyticsConfig.googleAdsConversionLabel)window.gtag?.('event','conversion',{send_to:`${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsConversionLabel}`,transport_type:'beacon'})
}
