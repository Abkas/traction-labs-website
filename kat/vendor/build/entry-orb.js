import { h, render } from 'preact';
import { ThinkingOrb } from 'thinking-orbs';
// window.mountOrb(el, props) draws a thinking orb into el; mountOrb(el, null) removes it and stops its loop
window.mountOrb = (el, props) => render(props ? h(ThinkingOrb, props) : null, el);
