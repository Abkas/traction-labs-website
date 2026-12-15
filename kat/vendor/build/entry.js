import { h, render } from 'preact';
import { BotAvatar, botAvatarTypes, botAvatarPalette } from 'bot-avatars';
// window.mountBot(el, props) -> set(props): re-render with new props
window.mountBot = (el, props) => { let p = props; const draw = () => render(h(BotAvatar, p), el); draw(); return n => { p = { ...p, ...n }; draw(); }; };
window.botTypes = botAvatarTypes; window.botPalette = botAvatarPalette;
