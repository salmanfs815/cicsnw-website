import { donateTracking } from "../analytics";
import { assetPath } from "../assetPath";
import { siteConfig } from "../siteConfig";

const phoneHref = `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`;

export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-brand"><img className="footer-logo" src={assetPath("cicsnw-logo.png")} alt="CICSNW" /></div>
      <div><p className="footer-label">Visit</p><address>{siteConfig.addressLine1}<br />{siteConfig.addressLine2}</address></div>
      <div><p className="footer-label">Contact</p><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a><br /><a href={phoneHref}>{siteConfig.phone}</a></div>
      <div>
        <p className="footer-label">Connect</p>
        <div className="social-links">
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Join CICS on WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.4c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.2-3.4-8.4Zm-8.4 18.2c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.7 9.7 0 1 1 8.5 4.7Zm5.3-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.7.1-.2.1-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9 0 1.7 1.3 3.4 1.4 3.6.2.2 2.5 3.8 6 5.3 2.2.9 3.1 1 4.2.8.7-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.4-.2-.7-.4Z" /></svg>
            <span>WhatsApp</span>
          </a>
          <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" aria-label="Follow CICS on Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.1A12 12 0 1 0 10.1 24v-8.4h-3V12h3V9.3c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-1.9.9-1.9 1.8V12h3.3l-.5 3.6h-2.8V24A12 12 0 0 0 24 12.1Z" /></svg>
            <span>Facebook</span>
          </a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" aria-label="Follow Taiba Musallah on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2 0 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2 0-1.8-.2-2.2-.4a4.2 4.2 0 0 1-1.4-.9 4.2 4.2 0 0 1-.9-1.4c-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2ZM12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.1 1.4C1.4 2.7 1 3.3.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.1.5 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.5 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.5-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.1-.5-2.9-.3-.8-.7-1.5-1.4-2.1A5.8 5.8 0 0 0 19.8.6c-.8-.3-1.6-.5-2.9-.5C15.7 0 15.3 0 12 0Zm0 5.8A6.2 6.2 0 1 0 12 18.2 6.2 6.2 0 0 0 12 5.8ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.9-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0Z" /></svg>
            <span>Instagram</span>
          </a>
          <a href={siteConfig.youtubeUrl} target="_blank" rel="noreferrer" aria-label="Subscribe to CICS on YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
            <span>YouTube</span>
          </a>
        </div>
      </div>
      <div className="footer-action"><a className="button" href={siteConfig.donationUrl} {...donateTracking("footer")}>Donate now</a></div>
      <p className="copyright">© {new Date().getFullYear()} CICS. CRA Registered Charity BN {siteConfig.charityRegistrationNumber}.</p>
    </footer>
  );
}
