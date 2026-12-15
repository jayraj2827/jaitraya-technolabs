export function scrollToSection(id: string) {
  if (typeof document === 'undefined' || !id) return;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
