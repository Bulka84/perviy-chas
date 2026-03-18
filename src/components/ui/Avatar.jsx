export default function Avatar({ name, size = 'md', online, className = '' }) {
  const initials = name
    ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const sizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-14 h-14 text-base',
    lg: 'w-20 h-20 text-xl',
    xl: 'w-28 h-28 text-3xl',
    '2xl': 'w-36 h-36 text-4xl',
  };

  // Generate a consistent color based on name
  const colors = [
    ['#3D6B4F', '#EAF0EC'],
    ['#A67C52', '#F4EDE4'],
    ['#5A8C6A', '#EBF2ED'],
    ['#6B6560', '#EFEDEC'],
    ['#4A7C59', '#EAF1EC'],
  ];
  const idx = name ? name.charCodeAt(0) % colors.length : 0;
  const [bg, text] = colors[idx].reverse();

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={`${sizes[size]} rounded-full flex items-center justify-center font-display font-semibold ring-2 ring-[#E2DAD0]`}
        style={{ backgroundColor: colors[idx][1] || '#F0EBE3', color: colors[idx][0] || '#3D6B4F' }}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className={`absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 border-white ${
            online ? 'bg-[#4A7C59]' : 'bg-[#6B6560]/40'
          }`}
        />
      )}
    </div>
  );
}
