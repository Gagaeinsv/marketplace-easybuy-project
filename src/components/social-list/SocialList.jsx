import FacebookIcon from '../icons/FacebookIcon.jsx';
import InstagramIcon from '../icons/InstagramIcon.jsx';
import TelegramIcon from '../icons/TelegramIcon.jsx';
import YouTubeIcon from '../icons/YouTubeIcon.jsx';

const SocialList = () => {
  return (
    <div className="flex justify-around items-center gap-x-17">
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <FacebookIcon />
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <InstagramIcon />
      </a>
      <a
        href="https://t.me"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
      >
        <TelegramIcon />
      </a>
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
      >
        <YouTubeIcon />
      </a>
    </div>
  );
};

export default SocialList;
